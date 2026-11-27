// The same offline engine the server uses is bundled into the app, so the
// farmer still gets an answer when the network drops in the field.
import { diagnoseOffline } from '../../server/diagnose.js';

const TIMEOUT_MS = 15000;

async function fetchJson(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    if (!res.ok) throw new Error(`${url} failed: ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function getHealth() {
  try {
    return await fetchJson('/api/health');
  } catch {
    return { ok: false, mode: 'offline' };
  }
}

export async function diagnose({ text, lang, crop, attempt, tags }) {
  try {
    return await fetchJson('/api/diagnose', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, lang, crop, attempt, tags }),
    });
  } catch {
    const local = diagnoseOffline({ text, lang, cropHint: crop, attempt, extraTags: tags });
    return { ...local, onDevice: true };
  }
}
