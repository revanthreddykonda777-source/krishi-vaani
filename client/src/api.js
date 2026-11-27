// The same offline engine the server uses is bundled into the app, so the
// farmer still gets an answer when the network drops in the field.
import { diagnoseOffline } from '../../server/diagnose.js';

const TIMEOUT_MS = 15000;
const BASE = import.meta.env.BASE_URL; // "/" normally, "/krishi-vaani/" on GitHub Pages

// VITE_STATIC=true builds the app with no server at all (GitHub Pages):
// every answer comes from the built-in expert list on the device.
export const STATIC_SITE = import.meta.env.VITE_STATIC === 'true';

async function fetchJson(path, options = {}, timeoutMs = TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${BASE}${path}`, { ...options, signal: controller.signal });
    if (!res.ok) throw new Error(`${path} failed: ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function getHealth() {
  if (STATIC_SITE) return { ok: true, mode: 'offline', voice: 'browser' };
  try {
    return await fetchJson('api/health');
  } catch {
    return { ok: false, mode: 'offline', voice: 'browser' };
  }
}

/** Sends a resized leaf photo (base64 JPEG). Returns null when photo checking is not available. */
export async function diagnosePhoto({ image, lang, crop }) {
  if (STATIC_SITE) return null;
  try {
    return await fetchJson('api/photo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image, mediaType: 'image/jpeg', lang, crop }),
    }, 45000);
  } catch {
    return null;
  }
}

export async function diagnose({ text, lang, crop, attempt, tags }) {
  const onDevice = () => diagnoseOffline({ text, lang, cropHint: crop, attempt, extraTags: tags });
  if (STATIC_SITE) return onDevice();
  try {
    return await fetchJson('api/diagnose', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, lang, crop, attempt, tags }),
    });
  } catch {
    return { ...onDevice(), onDevice: true };
  }
}
