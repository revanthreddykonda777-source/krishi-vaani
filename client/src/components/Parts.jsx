import { useState } from 'react';
import { LANGUAGES, KISAN_CALL_CENTRE, KISAN_TEL } from '../i18n.js';
import {
  MicIcon, StopIcon, PhoneIcon, SproutLogo, CropIcon, SendIcon, KeyboardIcon, HistoryIcon,
} from './Icons.jsx';

export function Header({ tt, lang, onLang, onHome }) {
  return (
    <header className="header">
      <button className="brand" onClick={onHome} aria-label={tt.appName}>
        <SproutLogo size={40} />
        <span className="brand-text">
          <span className="brand-name">{tt.appName}</span>
          <span className="brand-sub">{tt.appSub}</span>
        </span>
      </button>
      <div className="lang-switch" role="radiogroup" aria-label="Language">
        {LANGUAGES.map((l) => (
          <button
            key={l.code}
            role="radio"
            aria-checked={lang === l.code}
            aria-label={l.label}
            className={lang === l.code ? 'on' : ''}
            onClick={() => onLang(l.code)}
          >
            {l.short}
          </button>
        ))}
      </div>
    </header>
  );
}

const BAR_SHAPE = [0.55, 0.85, 1, 0.8, 0.5];

export function MicButton({ tt, listening, disabled, onStart, onStop, small = false, level = null, hint = null }) {
  const measured = listening && level !== null;
  return (
    <div className={`mic-wrap ${small ? 'small' : ''}`}>
      <button
        className={`mic ${listening ? 'live' : ''}`}
        onClick={listening ? onStop : onStart}
        disabled={disabled}
        aria-label={listening ? tt.tapToStop : tt.tapToSpeak}
      >
        <span className="ripple r1" />
        <span className="ripple r2" />
        <span className="ripple r3" />
        <span className="mic-core">{listening ? <StopIcon size={small ? 26 : 40} /> : <MicIcon size={small ? 30 : 48} />}</span>
      </button>
      <div className="mic-label" aria-live="polite">
        {listening ? (
          <>
            <span className={`bars ${measured ? 'measured' : ''}`} aria-hidden="true">
              {BAR_SHAPE.map((shape, i) => (
                <i key={i} style={measured ? { transform: `scaleY(${Math.max(0.15, Math.min(1, level * shape * 1.6))})` } : undefined} />
              ))}
            </span>
            {tt.listening}
            <span className="mic-hint">{hint ?? tt.tapToStop}</span>
          </>
        ) : (
          <>
            {tt.tapToSpeak}
            {hint && <span className="mic-hint">{hint}</span>}
          </>
        )}
      </div>
    </div>
  );
}

export function LiveTranscript({ text }) {
  if (!text) return null;
  return (
    <p className="live-text" aria-live="polite">
      {text}
    </p>
  );
}

export function TypeBox({ tt, onSubmit, disabled }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  if (!open) {
    return (
      <button className="link-btn" onClick={() => setOpen(true)}>
        <KeyboardIcon size={18} /> {tt.orType}
      </button>
    );
  }
  const submit = (e) => {
    e.preventDefault();
    const v = value.trim();
    if (v) {
      onSubmit(v);
      setValue('');
    }
  };
  return (
    <form className="type-box" onSubmit={submit}>
      <input
        autoFocus
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={tt.typePlaceholder}
        aria-label={tt.orType}
        maxLength={500}
      />
      <button type="submit" disabled={disabled || !value.trim()} aria-label={tt.send}>
        <SendIcon size={20} />
      </button>
    </form>
  );
}

export function CropChips({ choices, selected, onPick, big = false }) {
  return (
    <div className={`crop-chips ${big ? 'big' : ''}`}>
      {choices.map((c) => (
        <button
          key={c.id}
          className={`crop-chip ${selected === c.id ? 'on' : ''}`}
          aria-pressed={selected === c.id}
          onClick={() => onPick(c.id)}
        >
          <CropIcon crop={c.id} size={big ? 34 : 24} />
          <span>{c.name}</span>
        </button>
      ))}
    </div>
  );
}

export function ExpertCard({ tt, tone = 'calm' }) {
  return (
    <section className={`expert ${tone}`}>
      <div>
        <h3>{tt.expertTitle}</h3>
        <p>{tt.expertText}</p>
      </div>
      <a className="call-btn" href={KISAN_TEL}>
        <PhoneIcon size={22} /> {tt.callNow} <strong>{KISAN_CALL_CENTRE}</strong>
      </a>
    </section>
  );
}

export function Examples({ tt, examples, onPick, disabled }) {
  return (
    <section className="examples" aria-label={tt.tryExamples}>
      <p className="eyebrow">{tt.tryExamples}</p>
      <div className="example-list">
        {examples.map((ex) => (
          <button key={ex.id} className="example-chip" onClick={() => onPick(ex.text)} disabled={disabled}>
            <span className="ex-lang">{ex.label}</span>
            <span className="ex-text">“{ex.text}”</span>
          </button>
        ))}
      </div>
    </section>
  );
}

// Shown next to the phone on laptops/desktops – mainly for first-time
// visitors (and judges) to understand the product in 10 seconds.
export function SidePanel({ tt, mode }) {
  return (
    <aside className="side">
      <div className="side-brand">
        <SproutLogo size={56} />
        <div>
          <h1>Krishi Vaani</h1>
          <p className="side-te">కృషి వాణి · कृषि वाणी</p>
        </div>
      </div>
      <p className="side-lead">{tt.sideLead}</p>
      <ol className="side-steps">
        {tt.sideSteps.map(([title, rest]) => (
          <li key={title}>
            <span>
              <strong>{title}</strong>
              {rest}
            </span>
          </li>
        ))}
      </ol>
      <div className="side-tips">
        <p>
          <strong>{tt.sideTry[0]}</strong>
          {tt.sideTry[1]}
        </p>
        <p className={`mode ${mode}`}>
          <span className="dot" />
          {mode === 'ai' ? tt.sideModeAi : tt.sideModeOffline}
        </p>
      </div>
      <p className="side-foot">{tt.sideFoot}</p>
    </aside>
  );
}

export function Thinking({ tt }) {
  return (
    <div className="thinking" role="status">
      <div className="sprout-loader" aria-hidden="true">
        <span /><span /><span />
      </div>
      <p>{tt.thinking}</p>
    </div>
  );
}

export function Footer({ tt, mode, voice, onHistory, historyCount }) {
  return (
    <footer className="footer">
      <button className="history-btn" onClick={onHistory}>
        <HistoryIcon size={20} /> {tt.history}
        {historyCount > 0 && <span className="count">{historyCount}</span>}
      </button>
      <span className="mode-stack">
        <span className={`mode ${mode}`} title={mode === 'ai' ? tt.modeAi : tt.keyMissing}>
          <span className="dot" />
          {mode === 'ai' ? tt.modeAi : tt.modeOffline}
        </span>
        <span
          className={`mode ${voice !== 'browser' ? 'ai' : ''}`}
          title={voice === 'browser' ? tt.voiceKeyMissing : undefined}
        >
          <span className="dot" />
          {voice === 'bhashini' ? tt.voiceBhashini : voice === 'sarvam' ? tt.voiceSarvam : tt.voiceBrowser}
        </span>
      </span>
    </footer>
  );
}
