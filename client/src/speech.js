// Voice in and voice out, using the browser's built-in speech engines.
// No API keys needed. Chrome (Android and desktop) supports Telugu (te-IN),
// Hindi (hi-IN) and Indian English (en-IN) recognition.

import { useCallback, useEffect, useRef, useState } from 'react';

const Recognition =
  typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;

export const speechInputSupported = Boolean(Recognition);

/**
 * Tap-to-start / tap-to-stop listening (never always-on, so field noise
 * between questions is ignored).
 * onFinal(text) is called once with the best transcript.
 * onError(code) gets: 'no-speech' | 'not-allowed' | 'network' | 'unsupported' | other.
 */
export function useListener({ lang, onFinal, onError }) {
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState('');
  const recRef = useRef(null);
  const finalRef = useRef('');
  const handlers = useRef({ onFinal, onError });
  handlers.current = { onFinal, onError };

  const suppressRef = useRef(false);

  // stop(): finish listening and use what was heard.
  const stop = useCallback(() => {
    recRef.current?.stop();
  }, []);

  // cancel(): stop listening and throw away anything heard (e.g. a button was tapped instead).
  const cancel = useCallback(() => {
    suppressRef.current = true;
    recRef.current?.abort();
  }, []);

  const start = useCallback(() => {
    if (!Recognition) {
      handlers.current.onError?.('unsupported');
      return;
    }
    synth?.cancel();
    if (recRef.current) {
      // Detach the old session so its late events can't reach the new one.
      recRef.current.onresult = null;
      recRef.current.onerror = null;
      recRef.current.onend = null;
      recRef.current.abort();
      recRef.current = null;
    }
    suppressRef.current = false;
    finalRef.current = '';
    setInterim('');

    const rec = new Recognition();
    rec.lang = lang;
    rec.interimResults = true;
    rec.continuous = true; // keep listening through short pauses; farmer taps to stop
    rec.maxAlternatives = 1;

    let errored = false;
    let silenceTimer = null;
    const armSilenceTimer = () => {
      clearTimeout(silenceTimer);
      // Auto-stop after a long pause so the farmer doesn't have to tap.
      silenceTimer = setTimeout(() => rec.stop(), 3500);
    };

    rec.onstart = () => {
      setListening(true);
      armSilenceTimer();
    };
    rec.onresult = (event) => {
      let finalText = '';
      let interimText = '';
      for (let i = 0; i < event.results.length; i += 1) {
        const res = event.results[i];
        if (res.isFinal) finalText += res[0].transcript + ' ';
        else interimText += res[0].transcript;
      }
      finalRef.current = finalText.trim();
      setInterim((finalText + interimText).trim());
      armSilenceTimer();
    };
    rec.onerror = (event) => {
      errored = true;
      clearTimeout(silenceTimer);
      // 'aborted' happens when we restart on purpose – not a real error.
      if (event.error !== 'aborted') handlers.current.onError?.(event.error);
    };
    rec.onend = () => {
      clearTimeout(silenceTimer);
      setListening(false);
      setInterim('');
      recRef.current = null;
      if (suppressRef.current) return;
      const text = finalRef.current || '';
      if (text) handlers.current.onFinal?.(text);
      else if (!errored) handlers.current.onError?.('no-speech');
    };

    recRef.current = rec;
    try {
      rec.start();
    } catch {
      handlers.current.onError?.('unsupported');
    }
  }, [lang]);

  useEffect(
    () => () => {
      suppressRef.current = true;
      recRef.current?.abort();
    },
    [],
  );

  return { listening, interim, start, stop, cancel };
}

// ---------------------------------------------------------------------------
// Speaking
// ---------------------------------------------------------------------------
const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;

// Natural-sounding voices first (Edge "Online (Natural)", Google voices),
// then any voice for the exact region, then any voice for the language.
function voiceScore(v, lang) {
  let score = 0;
  if (v.lang?.replace('_', '-') === lang) score += 4;
  if (/natural|neural/i.test(v.name)) score += 3;
  if (/online|google/i.test(v.name)) score += 2;
  if (!v.localService) score += 1;
  return score;
}

function findVoice(lang) {
  if (!synth) return null;
  const base = lang.split('-')[0].toLowerCase();
  const matches = synth
    .getVoices()
    .filter((v) => v.lang?.replace('_', '-').toLowerCase().split('-')[0] === base);
  if (matches.length === 0) return null;
  return matches.sort((a, b) => voiceScore(b, lang) - voiceScore(a, lang))[0];
}

// Voices load a moment after the page opens; until then we can't tell
// whether a language is missing.
const voicesKnown = () => Boolean(synth && synth.getVoices().length > 0);

// ---------------------------------------------------------------------------
// Natural voice from the server (Sarvam AI). Turned on when /api/health says
// a voice key is set; otherwise – or if it fails – the browser voice is used.
// ---------------------------------------------------------------------------
let serverVoice = false;

export function setServerVoice(on) {
  serverVoice = Boolean(on);
}

export function hasVoiceFor(lang) {
  return serverVoice || Boolean(findVoice(lang));
}

const audioCache = new Map(); // "te|text" -> Promise<objectURL>
const AUDIO_CACHE_LIMIT = 60;

function fetchAudio(text, lang) {
  const short = lang.split('-')[0];
  const key = `${short}|${text}`;
  if (audioCache.has(key)) return audioCache.get(key);
  const promise = fetch(`${import.meta.env.BASE_URL}api/tts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, lang: short }),
  })
    .then((res) => {
      if (!res.ok) throw new Error(`tts ${res.status}`);
      return res.blob();
    })
    .then((blob) => URL.createObjectURL(blob));
  promise.catch(() => audioCache.delete(key));
  if (audioCache.size >= AUDIO_CACHE_LIMIT) {
    const [oldKey, oldPromise] = audioCache.entries().next().value;
    audioCache.delete(oldKey);
    oldPromise.then((url) => URL.revokeObjectURL(url)).catch(() => {});
  }
  audioCache.set(key, promise);
  return promise;
}

/** Starts downloading the voice for these parts so playback can start instantly later. */
export function prefetchSpeech(parts, lang) {
  if (!serverVoice) return;
  parts.forEach((p) => p?.text && fetchAudio(p.text, lang));
}

let currentAudio = null;
let stopCurrent = null;

function playUrl(url) {
  return new Promise((resolve) => {
    const audio = new Audio(url);
    currentAudio = audio;
    stopCurrent = () => resolve('stopped');
    audio.onended = () => resolve('ended');
    audio.onerror = () => resolve('error');
    audio.play().catch(() => resolve('error'));
  }).finally(() => {
    currentAudio = null;
    stopCurrent = null;
  });
}

// Every new speech request gets a new token, so callbacks from an older,
// cancelled request can never change what the screen shows.
let speechToken = 0;

export function stopSpeaking() {
  speechToken += 1;
  synth?.cancel();
  if (currentAudio) {
    currentAudio.pause();
    stopCurrent?.();
  }
}

function speakWithBrowser(items, lang, { live, onPart, finish }) {
  if (!synth || items.length === 0) {
    finish();
    return;
  }
  const voice = findVoice(lang);
  // No voice for this language on this device (e.g. no Telugu voice in
  // desktop Chrome): reading Telugu with an English voice sounds like
  // nonsense, so stay silent – the text is on screen with a note.
  if (!voice && voicesKnown()) {
    // finish a moment later, so the next screen is showing before "after
    // speaking" actions (like listening for yes / no) run
    setTimeout(finish, 400);
    return;
  }
  items.forEach((part, i) => {
    const u = new SpeechSynthesisUtterance(part.text);
    u.lang = lang;
    if (voice) u.voice = voice;
    u.rate = 0.95; // a little slower is easier to follow in the field
    u.onstart = () => live() && onPart?.(part.key ?? null);
    u.onerror = finish;
    if (i === items.length - 1) u.onend = finish;
    synth.speak(u);
  });
}

async function speakWithServer(items, lang, ctx) {
  const pending = items.map((p) => fetchAudio(p.text, lang)); // all download in parallel
  for (let i = 0; i < items.length; i += 1) {
    let url;
    try {
      url = await pending[i];
    } catch {
      if (ctx.live()) speakWithBrowser(items.slice(i), lang, ctx); // fall back for the rest
      return;
    }
    if (!ctx.live()) return;
    ctx.onPart?.(items[i].key ?? null);
    const outcome = await playUrl(url);
    if (outcome === 'stopped' || !ctx.live()) return;
    if (outcome === 'error') {
      speakWithBrowser(items.slice(i), lang, ctx);
      return;
    }
  }
  ctx.finish();
}

/**
 * Speaks a list of parts one after another ([{ key, text }]).
 * onPart(key) fires as each part starts (used to highlight it on screen);
 * onEnd() fires once when everything is finished, stopped, or failed.
 */
export function speakParts(parts, lang, { onPart, onEnd } = {}) {
  stopSpeaking();
  const token = speechToken;
  const live = () => token === speechToken;
  const items = parts.filter((p) => p && p.text);
  let finished = false;
  const finish = () => {
    if (finished || !live()) return;
    finished = true;
    onPart?.(null);
    onEnd?.();
  };
  if (items.length === 0) {
    finish();
    return;
  }
  const ctx = { live, onPart, finish };
  if (serverVoice) speakWithServer(items, lang, ctx);
  else speakWithBrowser(items, lang, ctx);
}

/** Speaks one piece of text. */
export function speak(text, lang, { onEnd } = {}) {
  speakParts([{ key: null, text }], lang, { onEnd });
}
// ---------------------------------------------------------------------------
// Live microphone level (0..1) for the listening animation.
// Android/iOS share one microphone between apps, and opening it twice can
// break speech recognition there – so on phones we use a gentle animation.
// ---------------------------------------------------------------------------
const isPhone = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

export function useMicLevel(active) {
  const [level, setLevel] = useState(null); // null = not measured, use animation
  useEffect(() => {
    if (!active || isPhone || !navigator.mediaDevices?.getUserMedia) return undefined;
    let stream;
    let ctx;
    let raf = 0;
    let cancelled = false;
    navigator.mediaDevices
      .getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
      .then((s) => {
        if (cancelled) {
          s.getTracks().forEach((t) => t.stop());
          return;
        }
        stream = s;
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        ctx.createMediaStreamSource(stream).connect(analyser);
        const data = new Uint8Array(analyser.fftSize);
        let smooth = 0;
        const tick = () => {
          analyser.getByteTimeDomainData(data);
          let sum = 0;
          for (let i = 0; i < data.length; i += 1) {
            const v = (data[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / data.length);
          smooth = smooth * 0.7 + Math.min(1, rms * 6) * 0.3;
          setLevel(smooth);
          raf = requestAnimationFrame(tick);
        };
        tick();
      })
      .catch(() => setLevel(null));
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((t) => t.stop());
      ctx?.close().catch(() => {});
      setLevel(null);
    };
  }, [active]);
  return level;
}

// Voices load asynchronously in Chrome – this hook re-renders once they arrive.
export function useVoicesReady() {
  const [ready, setReady] = useState(() => Boolean(synth?.getVoices().length));
  useEffect(() => {
    if (!synth) return undefined;
    const update = () => setReady(synth.getVoices().length > 0);
    synth.addEventListener?.('voiceschanged', update);
    update();
    return () => synth.removeEventListener?.('voiceschanged', update);
  }, []);
  return ready;
}
