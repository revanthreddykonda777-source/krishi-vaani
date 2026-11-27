import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { diagnoseOffline, LANGS } from './diagnose.js';
import { aiEnabled, diagnoseWithAI } from './ai.js';
import { CROPS, TAGS } from './knowledge.js';
import { ttsEnabled, ttsProvider, synthesize } from './tts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT) || 3000;

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    mode: aiEnabled() ? 'ai' : 'offline',
    voice: ttsProvider() ?? 'browser',
    message: aiEnabled()
      ? 'AI understanding is on (answers still come only from the expert list).'
      : 'AI key missing — running in offline expert mode. Add ANTHROPIC_API_KEY to enable AI understanding.',
    voiceMessage: ttsEnabled()
      ? `Natural voice is on (${ttsProvider() === 'bhashini' ? 'Bhashini' : 'Sarvam AI'}).`
      : 'Voice key missing — using the browser voice. Add BHASHINI_USER_ID + BHASHINI_API_KEY (free) or SARVAM_API_KEY for a natural Telugu, Hindi and English voice.',
  });
});

// Natural voice (Bhashini or Sarvam AI). Returns audio, or 503 when no key is
// set so the app falls back to the browser's own voice.
app.post('/api/tts', async (req, res) => {
  if (!ttsEnabled()) {
    return res.status(503).json({ error: 'Voice key missing — using browser voice.' });
  }
  const { text, lang } = req.body ?? {};
  if (typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({ error: 'No text to speak.' });
  }
  try {
    const { audio, contentType } = await synthesize(text, LANGS.includes(lang) ? lang : 'te');
    res.set({ 'Content-Type': contentType, 'Cache-Control': 'private, max-age=86400' }).send(audio);
  } catch (error) {
    console.warn('[tts]', error.message);
    res.status(error.status && error.status < 600 ? error.status : 502).json({ error: 'Voice unavailable.' });
  }
});

app.post('/api/diagnose', async (req, res) => {
  const { text, lang, crop, attempt, tags } = req.body ?? {};
  const extraTags = Array.isArray(tags) ? tags.filter((t) => typeof t === 'string' && TAGS[t]).slice(0, 10) : [];
  const cleanText = typeof text === 'string' ? text.trim().slice(0, 1000) : '';
  if (!cleanText && extraTags.length === 0) {
    return res.status(400).json({ error: 'Please say or type what you see on your crop.' });
  }
  const params = {
    text: cleanText,
    lang: LANGS.includes(lang) ? lang : 'te',
    cropHint: CROPS[crop] ? crop : null,
    attempt: Number.isInteger(attempt) && attempt > 0 ? Math.min(attempt, 5) : 1,
    extraTags,
  };
  try {
    const result = aiEnabled() ? await diagnoseWithAI(params) : diagnoseOffline(params);
    res.json(result);
  } catch (error) {
    console.error('[diagnose] failed:', error);
    res.json(diagnoseOffline(params));
  }
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }));

// Serve the built app (production / Docker).
if (fs.existsSync(path.join(DIST, 'index.html'))) {
  app.use(
    express.static(DIST, {
      maxAge: '1h',
      index: false,
      // The service worker and manifest must always be fresh so updates reach phones.
      setHeaders: (res, filePath) => {
        if (/(sw\.js|manifest\.webmanifest)$/.test(filePath)) res.setHeader('Cache-Control', 'no-cache');
      },
    }),
  );
  app.get(/.*/, (_req, res) => res.sendFile(path.join(DIST, 'index.html')));
} else {
  app.get('/', (_req, res) =>
    res
      .type('text')
      .send('Krishi Vaani API is running. Build the app with "npm run build", or use "npm run dev" for development.'),
  );
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(
    `Krishi Vaani running on http://localhost:${PORT}  (understanding: ${aiEnabled() ? 'AI' : 'offline expert'}, voice: ${ttsProvider() ?? 'browser'})`,
  );
});
