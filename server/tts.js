// Natural Indian-language voice for Krishi Vaani.
//
// Two optional providers (the app never needs a key – without one, the
// browser's own voice is used):
//
//  1. Bhashini (Government of India, free for proof-of-concept use)
//     BHASHINI_USER_ID + BHASHINI_API_KEY from https://bhashini.gov.in/ulca → My Profile
//     Step 1  POST https://meity-auth.ulcacontrib.org/ulca/apis/v0/model/getModelsPipeline
//             headers userID, ulcaApiKey → serviceId + callbackUrl + inferenceApiKey {name, value}
//     Step 2  POST <callbackUrl> with header <name>: <value>
//             → pipelineResponse[].audio[0].audioContent (base64 WAV)
//
//  2. Sarvam AI Bulbul (paid after free sign-up credits)
//     SARVAM_API_KEY from https://dashboard.sarvam.ai
//     POST https://api.sarvam.ai/text-to-speech (header api-subscription-key)
//     → { audios: ["<base64>"] }
//
// If both are configured, TTS_PROVIDER=bhashini|sarvam picks one (default: bhashini, the free one).

const LANG = { te: { bhashini: 'te', sarvam: 'te-IN' }, hi: { bhashini: 'hi', sarvam: 'hi-IN' }, en: { bhashini: 'en', sarvam: 'en-IN' } };
const MAX_CHARS = 2500;

const env = (name) => (process.env[name] || '').trim();

function bhashiniConfigured() {
  return Boolean(env('BHASHINI_USER_ID') && env('BHASHINI_API_KEY'));
}

function sarvamConfigured() {
  return Boolean(env('SARVAM_API_KEY'));
}

/** 'bhashini' | 'sarvam' | null */
export function ttsProvider() {
  const wanted = env('TTS_PROVIDER').toLowerCase();
  if (wanted === 'sarvam' && sarvamConfigured()) return 'sarvam';
  if (wanted === 'bhashini' && bhashiniConfigured()) return 'bhashini';
  if (bhashiniConfigured()) return 'bhashini';
  if (sarvamConfigured()) return 'sarvam';
  return null;
}

export const ttsEnabled = () => ttsProvider() !== null;

function httpError(message, status = 502) {
  const err = new Error(message);
  err.status = status;
  return err;
}

async function postJson(url, headers, body, timeoutMs = 20000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    let json = null;
    try {
      json = await res.json();
    } catch {
      /* non-JSON reply */
    }
    return { res, json };
  } catch (error) {
    throw httpError(`request to ${new URL(url).host} failed: ${error.message}`);
  } finally {
    clearTimeout(timer);
  }
}

// --------------------------------------------------------------------- Bhashini
const BHASHINI_CONFIG_URL = 'https://meity-auth.ulcacontrib.org/ulca/apis/v0/model/getModelsPipeline';
// MeitY's public pipeline; override with BHASHINI_PIPELINE_ID if your account uses another.
const BHASHINI_PIPELINE_ID = () => env('BHASHINI_PIPELINE_ID') || '64392f96daac500b55c543cd';
const BHASHINI_GENDER = () => (env('BHASHINI_VOICE_GENDER').toLowerCase() === 'male' ? 'male' : 'female');

const bhashiniServices = new Map(); // language -> { serviceId, callbackUrl, authName, authValue }

async function bhashiniService(language, { refresh = false } = {}) {
  if (!refresh && bhashiniServices.has(language)) return bhashiniServices.get(language);
  const { res, json } = await postJson(
    BHASHINI_CONFIG_URL,
    { userID: env('BHASHINI_USER_ID'), ulcaApiKey: env('BHASHINI_API_KEY') },
    {
      pipelineTasks: [{ taskType: 'tts', config: { language: { sourceLanguage: language } } }],
      pipelineRequestConfig: { pipelineId: BHASHINI_PIPELINE_ID() },
    },
  );
  if (!res.ok) throw httpError(`Bhashini config returned ${res.status}`);

  const task = json?.pipelineResponseConfig?.find((t) => t.taskType === 'tts');
  const config = task?.config?.find((c) => c?.language?.sourceLanguage === language) ?? task?.config?.[0];
  const endpoint = json?.pipelineInferenceAPIEndPoint;
  const service = {
    serviceId: config?.serviceId,
    callbackUrl: endpoint?.callbackUrl,
    authName: endpoint?.inferenceApiKey?.name,
    authValue: endpoint?.inferenceApiKey?.value,
  };
  if (!service.serviceId || !service.callbackUrl || !service.authName || !service.authValue) {
    throw httpError(`Bhashini has no text-to-speech service for "${language}" in this pipeline`);
  }
  bhashiniServices.set(language, service);
  return service;
}

async function bhashiniSpeak(text, lang) {
  const language = LANG[lang].bhashini;
  const run = async (service) =>
    postJson(
      service.callbackUrl,
      { [service.authName]: service.authValue },
      {
        pipelineTasks: [
          {
            taskType: 'tts',
            config: { language: { sourceLanguage: language }, serviceId: service.serviceId, gender: BHASHINI_GENDER() },
          },
        ],
        inputData: { input: [{ source: text }] },
      },
      30000,
    );

  let service = await bhashiniService(language);
  let { res, json } = await run(service);
  if (res.status === 401 || res.status === 403) {
    // The inference key may have changed – ask for a fresh one once.
    service = await bhashiniService(language, { refresh: true });
    ({ res, json } = await run(service));
  }
  if (!res.ok) throw httpError(`Bhashini returned ${res.status}`);

  const tts = json?.pipelineResponse?.find((p) => p.taskType === 'tts') ?? json?.pipelineResponse?.[0];
  const b64 = tts?.audio?.[0]?.audioContent;
  if (!b64) throw httpError('Bhashini returned no audio');
  return { audio: Buffer.from(b64, 'base64'), contentType: 'audio/wav' };
}

// ----------------------------------------------------------------------- Sarvam
async function sarvamSpeak(text, lang) {
  const { res, json } = await postJson(
    'https://api.sarvam.ai/text-to-speech',
    { 'api-subscription-key': env('SARVAM_API_KEY') },
    {
      text,
      language_code: LANG[lang].sarvam,
      model: env('SARVAM_TTS_MODEL') || 'bulbul:v3',
      // bulbul:v3 voices are lowercase names, e.g. shubh, priya, kavya.
      speaker: env('SARVAM_SPEAKER') || 'shubh',
      pace: Number(env('SARVAM_PACE')) || 0.95,
      speech_sample_rate: 24000,
      output_audio_codec: 'mp3',
    },
  );
  if (!res.ok) throw httpError(`Sarvam returned ${res.status}${json?.error?.message ? `: ${json.error.message}` : ''}`);
  const b64 = Array.isArray(json?.audios) ? json.audios.join('') : '';
  if (!b64) throw httpError('Sarvam returned no audio');
  return { audio: Buffer.from(b64, 'base64'), contentType: 'audio/mpeg' };
}

// ------------------------------------------------------------------------ shared
// Small cache: the same sentence (e.g. the safety line) is spoken often.
const cache = new Map();
const CACHE_LIMIT = 300;

/** Returns { audio: Buffer, contentType } or throws an Error with .status. */
export async function synthesize(text, lang) {
  const provider = ttsProvider();
  if (!provider) throw httpError('No voice key set', 503);
  const clean = String(text || '').replace(/\s+/g, ' ').trim().slice(0, MAX_CHARS);
  if (!clean) throw httpError('No text to speak', 400);
  const safeLang = LANG[lang] ? lang : 'te';

  const key = `${provider}|${safeLang}|${clean}`;
  if (cache.has(key)) return cache.get(key);

  const result = provider === 'bhashini' ? await bhashiniSpeak(clean, safeLang) : await sarvamSpeak(clean, safeLang);
  if (cache.size >= CACHE_LIMIT) cache.delete(cache.keys().next().value);
  cache.set(key, result);
  return result;
}
