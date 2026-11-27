// Local history + settings, stored on the phone (works offline, no login).

const HISTORY_KEY = 'kv.history.v1';
const LANG_KEY = 'kv.lang';
const MAX_ITEMS = 50;
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or disabled – the app still works without history */
  }
}

const INTRO_KEY = 'kv.introDone';

export const loadLang = () => read(LANG_KEY, 'te');
export const saveLang = (lang) => write(LANG_KEY, lang);
export const introDone = () => read(INTRO_KEY, false) === true;
export const markIntroDone = () => write(INTRO_KEY, true);

export const loadHistory = () => read(HISTORY_KEY, []);

export function addToHistory({ text, lang, result }) {
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    at: Date.now(),
    text,
    lang,
    result,
    followUp: null, // 'better' | 'not_better' once the farmer answers
  };
  const items = [entry, ...loadHistory()].slice(0, MAX_ITEMS);
  write(HISTORY_KEY, items);
  return items;
}

export function setFollowUp(id, answer) {
  const items = loadHistory().map((e) => (e.id === id ? { ...e, followUp: answer } : e));
  write(HISTORY_KEY, items);
  return items;
}

/**
 * The oldest unanswered question that is at least a week old.
 * Add ?followup=now to the URL to see the reminder immediately (for demos).
 */
export function dueFollowUp(items) {
  const now = new URLSearchParams(window.location.search).get('followup') === 'now';
  const minAge = now ? 0 : WEEK_MS;
  return [...items].reverse().find((e) => !e.followUp && Date.now() - e.at >= minAge) ?? null;
}
