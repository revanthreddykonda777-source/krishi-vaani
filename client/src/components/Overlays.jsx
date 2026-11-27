import { useEffect, useRef } from 'react';
import { LANGUAGES, doseText } from '../i18n.js';
import { SproutLogo, CropIcon, ShieldIcon } from './Icons.jsx';

// Closes on Escape and moves focus into the dialog (keyboard + screen readers).
function useDialog(onClose) {
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    ref.current?.focus();
    const onKey = (e) => e.key === 'Escape' && closeRef.current?.();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return ref;
}

/** Big, simple card the farmer can show at the pesticide shop. */
export function ShopCard({ tt, result, onClose }) {
  const ref = useDialog(onClose);
  const p = result.problem;
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="shop-title" onClick={onClose}>
      <div className="sheet shop" ref={ref} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
        <p className="shop-kicker">{tt.shopTitle}</p>
        <h2 id="shop-title" className="shop-problem">
          <CropIcon crop={result.crop.id} size={26} /> {result.crop.name} · {p.nameEn}
        </h2>
        <p className="shop-local">
          {tt.shopFor}: {p.name}
        </p>
        <ul className="shop-list">
          {p.sprays.map((s, i) => (
            <li key={s.name}>
              {p.sprays.length > 1 && <span className="spray-letter">{String.fromCharCode(65 + i)}</span>}
              <div>
                <strong className="shop-name">{s.name}</strong>
                <span className="shop-dose">
                  {doseText(s, tt)} · {s.perAcre} {tt.perAcre}
                </span>
              </div>
            </li>
          ))}
        </ul>
        {p.sprays.length > 1 && <p className="shop-note">{tt.shopNote}</p>}
        <p className="shop-safety">
          <ShieldIcon size={20} /> {tt.safety}
        </p>
        <button className="btn primary wide" onClick={onClose}>
          {tt.close}
        </button>
      </div>
    </div>
  );
}

/** First-time welcome: pick a language, then hear a short spoken hello. */
export function Intro({ tt, lang, onLang, onStart }) {
  const ref = useDialog(null);
  return (
    <div className="overlay intro-overlay" role="dialog" aria-modal="true" aria-labelledby="intro-title">
      <div className="sheet intro" ref={ref} tabIndex={-1}>
        <SproutLogo size={72} />
        <h2 id="intro-title">{tt.introHello}</h2>
        <p className="intro-text">{tt.introText}</p>
        <p className="eyebrow">{tt.introPick}</p>
        <div className="intro-langs" role="radiogroup" aria-label={tt.introPick}>
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              role="radio"
              aria-checked={lang === l.code}
              className={`intro-lang ${lang === l.code ? 'on' : ''}`}
              onClick={() => onLang(l.code)}
            >
              {l.label}
            </button>
          ))}
        </div>
        <button className="btn primary wide" onClick={onStart}>
          {tt.introStart}
        </button>
      </div>
    </div>
  );
}
