import { useRef, useState } from 'react';
import { SEASONS, SOILS, adviceQuestion } from '../../../server/advisor.js';
import { checkSprayWeather } from '../weather.js';
import { ExpertCard } from './Parts.jsx';
import { SpeakerIcon, StopIcon, LeafIcon, CameraIcon, CloudIcon } from './Icons.jsx';

const pick = (obj, lang) => obj[lang] ?? obj.en;

// ------------------------------------------------------------------ home: crop advice starter
export function AdviceStarter({ tt, lang, onAsk, disabled }) {
  return (
    <section className="advice-start">
      <p className="eyebrow">{tt.adviceKicker}</p>
      <h2 className="advice-start-title">{tt.adviceAsk}</h2>
      <button className="btn soft wide" disabled={disabled} onClick={() => onAsk(adviceQuestion({}, lang))}>
        <LeafIcon size={22} /> {adviceQuestion({}, lang)}
      </button>
      <AdviceChoices tt={tt} lang={lang} onAsk={onAsk} disabled={disabled} />
    </section>
  );
}

function AdviceChoices({ tt, lang, onAsk, disabled }) {
  return (
    <>
      <p className="hint">{tt.adviceSeason}</p>
      <div className="choice-row">
        {Object.keys(SEASONS).map((s) => (
          <button key={s} className="choice" disabled={disabled} onClick={() => onAsk(adviceQuestion({ season: s }, lang))}>
            {pick(SEASONS[s].name, lang)}
          </button>
        ))}
      </div>
      <p className="hint">{tt.adviceSoil}</p>
      <div className="choice-row soils">
        {Object.keys(SOILS).map((s) => (
          <button key={s} className={`choice soil-${s}`} disabled={disabled} onClick={() => onAsk(adviceQuestion({ soil: s }, lang))}>
            <span className="soil-dot" aria-hidden="true" />
            {pick(SOILS[s].name, lang)}
          </button>
        ))}
      </div>
    </>
  );
}

// ------------------------------------------------------------------ crop advice answer
export function AdviceCard({ tt, lang, advice, speaking, onListen, onStop, onAsk }) {
  return (
    <article className="answer advice">
      <div className="answer-main">
        <header className="answer-head">
          <p className="eyebrow">{tt.adviceKicker}</p>
          <h2 className="problem-name">{advice.title}</h2>
          <button className={`listen-btn ${speaking ? 'on' : ''}`} onClick={speaking ? onStop : onListen}>
            {speaking ? <StopIcon size={20} /> : <SpeakerIcon size={22} />}
            {speaking ? tt.stop : tt.listen}
          </button>
        </header>
        <section className="block">
          <ol className="advice-list">
            {advice.items.map((item) => (
              <li key={item.id}>
                <LeafIcon size={22} />
                <span>
                  <strong>{item.name}</strong>
                  {item.note && <span className="advice-note">{item.note}</span>}
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>
      <div className="answer-side">
        <section className="block spray-block">
          {advice.tips.map((tip) => (
            <div className="organic" key={tip}>
              <LeafIcon size={22} />
              <div>
                <span className="organic-label">{tt.adviceTip}</span>
                {tip}
              </div>
            </div>
          ))}
          <p className="eyebrow">{tt.adviceMore}</p>
          <AdviceChoices tt={tt} lang={lang} onAsk={onAsk} />
        </section>
        <ExpertCard tt={tt} />
      </div>
    </article>
  );
}

// ------------------------------------------------------------------ "I can't answer that"
export function HelpCard({ tt, lang, onAsk }) {
  return (
    <section className="card help">
      <h2 className="question">{tt.helpTitle}</h2>
      <ul className="help-list">
        {tt.helpItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <button className="btn soft wide" onClick={() => onAsk(adviceQuestion({}, lang))}>
        <LeafIcon size={22} /> {adviceQuestion({}, lang)}
      </button>
      <p className="hint">{tt.helpOther}</p>
      <ExpertCard tt={tt} />
    </section>
  );
}

// ------------------------------------------------------------------ "Can I spray today?"
export function WeatherCheck({ tt, onSpeak }) {
  const [state, setState] = useState({ status: 'idle' });

  const run = async () => {
    setState({ status: 'checking' });
    try {
      const r = await checkSprayWeather();
      const main = r.verdict === 'rain' ? tt.weatherRain : r.verdict === 'wind' ? tt.weatherWind(r.wind) : tt.weatherOk;
      const text = r.hot && r.verdict === 'ok' ? `${main} ${tt.weatherHot}` : main;
      setState({ status: 'done', verdict: r.verdict, text, place: r.isDefaultPlace ? tt.weatherDefaultPlace : tt.weatherYourPlace });
      onSpeak?.(text);
    } catch {
      setState({ status: 'fail' });
    }
  };

  return (
    <div className="weather">
      {state.status !== 'done' && (
        <button className="btn soft wide" onClick={run} disabled={state.status === 'checking'}>
          <CloudIcon size={22} /> {state.status === 'checking' ? tt.weatherChecking : tt.sprayCheck}
        </button>
      )}
      {state.status === 'fail' && <p className="notice">{tt.weatherFail}</p>}
      {state.status === 'done' && (
        <div className={`weather-result ${state.verdict}`} role="status">
          <CloudIcon size={24} />
          <div>
            <p className="weather-text">{state.text}</p>
            <p className="weather-place">
              {state.place} · Open-Meteo
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ leaf photo
// Resizes the photo on the phone (max 1024 px) so it uploads fast on slow networks.
export async function photoToJpeg(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = url;
    });
    const scale = Math.min(1, 1024 / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
    return { dataUrl, base64: dataUrl.split(',')[1] };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function PhotoButton({ tt, onPhoto, disabled, label }) {
  const input = useRef(null);
  return (
    <>
      <button className="btn soft wide" disabled={disabled} onClick={() => input.current?.click()}>
        <CameraIcon size={22} /> {label ?? tt.photoBtn}
      </button>
      <input
        ref={input}
        type="file"
        accept="image/*"
        capture="environment"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) onPhoto(file);
        }}
      />
    </>
  );
}

export function PhotoCard({ tt, photo, status, onPhoto }) {
  return (
    <section className="card photo-card">
      {photo && <img className="leaf-photo" src={photo} alt="" />}
      {status === 'checking' && (
        <div className="thinking" role="status">
          <div className="sprout-loader" aria-hidden="true">
            <span /><span /><span />
          </div>
          <p>{tt.photoChecking}</p>
        </div>
      )}
      {status === 'noai' && <p className="notice">{tt.photoNoAi}</p>}
      {status === 'unclear' && <p className="notice">{tt.photoUnclear}</p>}
      {status !== 'checking' && <PhotoButton tt={tt} onPhoto={onPhoto} label={tt.photoRetake} />}
    </section>
  );
}
