// Optional AI understanding with Claude.
//
// The app works fully without this. When ANTHROPIC_API_KEY is set, Claude
// reads the farmer's (often mixed-language, mis-heard) sentence and picks the
// crop, symptoms and problem — but ONLY from ids in our knowledge base, so it
// can never invent a pesticide or a dose. Any failure falls back to offline.

import Anthropic from '@anthropic-ai/sdk';
import { CROPS, TAGS, PROBLEMS, PROBLEM_BY_ID } from './knowledge.js';
import { buildResponse, diagnoseOffline, normalize, detectTags, rankWithChoice } from './diagnose.js';

const MODEL = process.env.ANTHROPIC_MODEL || 'claude-opus-5-5';

export function aiEnabled() {
  return Boolean(process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY.trim());
}

let client = null;
function getClient() {
  if (!client) client = new Anthropic({ timeout: 25_000, maxRetries: 1 });
  return client;
}

// The catalogue is stable, so it lives in the system prompt (cache-friendly).
const CATALOGUE = [
  'CROPS: ' + Object.keys(CROPS).join(', '),
  'SYMPTOM TAGS: ' + Object.entries(TAGS).map(([id, t]) => `${id} (${t.label.en})`).join('; '),
  'PROBLEMS:',
  ...PROBLEMS.map((p) => `- ${p.id} [crop: ${p.crop}] ${p.name.en}: ${p.signs.en}`),
].join('\n');

const SYSTEM = `You help a voice app for small farmers in Andhra Pradesh and Telangana.
The farmer's words come from speech recognition, so they may be in Telugu, Hindi, English or a mix, and some words may be mis-heard. Work out what they most likely meant.

Choose ONLY from this catalogue:
${CATALOGUE}

Reply with a single JSON object and nothing else:
{"crop": <crop id or null>, "symptoms": [<symptom tag ids>], "problem": <problem id or null>, "confidence": "high" | "medium" | "low"}

Rules:
- "crop" is null if the farmer did not say or clearly imply the crop.
- "problem" must belong to that crop. Use null when the description fits no problem well or is too vague — never guess.
- Only use ids that appear in the catalogue.`;

function parseJson(text) {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start === -1 || end <= start) return null;
  try {
    return JSON.parse(text.slice(start, end + 1));
  } catch {
    return null;
  }
}

const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

/**
 * Looks at a photo of a damaged leaf / plant and picks the crop and problem
 * from the same expert list. Returns the same shape as a spoken question.
 */
export async function diagnosePhoto({ image, mediaType, lang, cropHint }) {
  if (!PHOTO_TYPES.includes(mediaType)) mediaType = 'image/jpeg';
  const response = await getClient().beta.messages.create({
    model: MODEL,
    max_tokens: 4000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: 'low' },
    system: SYSTEM,
    messages: [
      {
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type: mediaType, data: image } },
          {
            type: 'text',
            text:
              'This is a farmer\'s photo of a crop plant. Identify the crop and the problem you can see, using only the catalogue. ' +
              'Use "problem": null with "confidence": "low" if the photo is unclear or the problem is not in the catalogue.' +
              (cropHint ? `\nCrop chosen on screen: ${cropHint}` : ''),
          },
        ],
      },
    ],
  });
  if (response.stop_reason === 'refusal') return { status: 'help', source: 'ai', crop: null, heard: [] };
  const parsed = parseJson(response.content.filter((b) => b.type === 'text').map((b) => b.text).join(''));
  if (!parsed) return { status: 'help', source: 'ai', crop: null, heard: [] };

  const cropId = CROPS[parsed.crop] ? parsed.crop : CROPS[cropHint] ? cropHint : null;
  const tags = Array.isArray(parsed.symptoms) ? [...new Set(parsed.symptoms.filter((t) => TAGS[t]))] : [];
  const problem = PROBLEM_BY_ID[parsed.problem];
  const sure = problem && problem.crop === cropId && parsed.confidence !== 'low';
  if (!cropId) return buildResponse({ lang, cropId: null, tags, ranked: [], source: 'ai' });
  const ranked = rankWithChoice(cropId, tags, '', sure ? problem.id : null);
  return buildResponse({ lang, cropId, tags, ranked, source: 'ai' });
}

export async function diagnoseWithAI({ text, lang, cropHint, attempt, extraTags = [] }) {
  const offline = () => diagnoseOffline({ text, lang, cropHint, attempt, extraTags });

  // Crop-choice questions are answered from the built-in farm calendar.
  const quick = offline();
  if (quick.status === 'advice') return quick;

  let parsed;
  try {
    const response = await getClient().beta.messages.create({
      model: MODEL,
      max_tokens: 4000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'low' },
      system: SYSTEM,
      messages: [
        {
          role: 'user',
          content: `Farmer said: "${String(text).slice(0, 600)}"${cropHint ? `\nCrop chosen on screen: ${cropHint}` : ''}`,
        },
      ],
    });
    if (response.stop_reason === 'refusal') return offline();
    const out = response.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
    parsed = parseJson(out);
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) {
      console.warn('[ai] ANTHROPIC_API_KEY was rejected — using offline mode.');
    } else if (error instanceof Anthropic.RateLimitError) {
      console.warn('[ai] rate limited — using offline mode for this request.');
    } else if (error instanceof Anthropic.APIError) {
      console.warn(`[ai] API error ${error.status} — using offline mode.`);
    } else {
      console.warn('[ai] request failed — using offline mode:', error?.message);
    }
    return offline();
  }
  if (!parsed) return offline();

  // Validate everything the model returned against the knowledge base.
  const cropId = CROPS[parsed.crop] ? parsed.crop : CROPS[cropHint] ? cropHint : null;
  const aiTags = Array.isArray(parsed.symptoms) ? parsed.symptoms.filter((t) => TAGS[t]) : [];
  const tags = [...new Set([...aiTags, ...detectTags(normalize(text)), ...extraTags])];
  const problem = PROBLEM_BY_ID[parsed.problem];
  const validProblem = problem && problem.crop === cropId && parsed.confidence !== 'low';

  if (!cropId) {
    return buildResponse({ lang, cropId: null, tags, ranked: [], attempt, source: 'ai' });
  }
  const ranked = validProblem
    ? rankWithChoice(cropId, tags, text, problem.id)
    : rankWithChoice(cropId, tags, text, null);
  const result = buildResponse({ lang, cropId, tags, ranked, attempt, source: 'ai' });

  // If the AI was unsure but the offline matcher is confident, keep the
  // offline answer; otherwise trust the AI's (validated) choice.
  if (result.status !== 'answer') {
    const fallback = offline();
    if (fallback.status === 'answer' && fallback.confidence === 'high') return fallback;
  }
  return result;
}
