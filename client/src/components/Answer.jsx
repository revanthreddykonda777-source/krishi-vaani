import { useEffect, useRef } from 'react';
import { doseText, shareText } from '../i18n.js';
import {
  CropIcon, SpeakerIcon, StopIcon, AlertIcon, ShieldIcon, ClockIcon, SprayIcon, LeafIcon, ShopIcon, WhatsAppIcon,
} from './Icons.jsx';
import { ExpertCard } from './Parts.jsx';

export default function Answer({ tt, result, speaking, activeKey, onListen, onStopListen, onShop, voiceMissing, weather }) {
  const { problem, crop, confidence, alternatives, heard } = result;
  const rootRef = useRef(null);

  // Keep the part being read aloud in view.
  useEffect(() => {
    if (!activeKey) return;
    const el = rootRef.current?.querySelector(`[data-say="${activeKey}"]`);
    el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [activeKey]);

  const say = (key) => ({ 'data-say': key, className: activeKey === key ? 'saying' : undefined });
  const shareHref = `https://wa.me/?text=${encodeURIComponent(shareText(result, tt))}`;

  return (
    <article className="answer" ref={rootRef}>
      <div className="answer-main">
      <header className={`answer-head ${activeKey === 'name' ? 'saying' : ''}`} data-say="name">
        <div className="answer-meta">
          <span className="pill crop-pill">
            <CropIcon crop={crop.id} size={18} /> {crop.name}
          </span>
          <span className={`pill conf ${confidence}`}>{tt.confidence[confidence]}</span>
        </div>
        <p className="eyebrow">{tt.likelyProblem}</p>
        <h2 className="problem-name">{problem.name}</h2>
        {problem.name !== problem.nameEn && <p className="problem-en">{problem.nameEn}</p>}
        <button className={`listen-btn ${speaking ? 'on' : ''}`} onClick={speaking ? onStopListen : onListen}>
          {speaking ? <StopIcon size={20} /> : <SpeakerIcon size={22} />}
          {speaking ? tt.stop : tt.listen}
        </button>
        {voiceMissing && <p className="voice-note">{tt.noVoice}</p>}
      </header>

      {problem.severe && (
        <div className={`serious ${activeKey === 'serious' ? 'saying' : ''}`} data-say="serious" role="alert">
          <AlertIcon size={24} />
          <p>{tt.serious}</p>
        </div>
      )}

      <section className="block">
        <h3>{tt.signs}</h3>
        <p className="signs">{problem.signs}</p>
        {heard.length > 0 && (
          <ul className="heard-tags">
            {heard.map((h) => (
              <li key={h.tag}>{h.label}</li>
            ))}
          </ul>
        )}
      </section>

      <section className="block">
        <h3>{tt.whatToDo}</h3>
        <ol className="steps">
          {problem.steps.map((s, i) => (
            <li key={i} {...say(`step-${i}`)}>
              <span className="step-no">{i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </section>

      </div>

      <div className="answer-side">
      <section className="block spray-block">
        <h3>
          <SprayIcon size={22} /> {tt.spray}
        </h3>
        {problem.sprays.length === 0 ? (
          <p className={`no-spray ${activeKey === 'spray' ? 'saying' : ''}`} data-say="spray">
            {tt.noSpray}
          </p>
        ) : (
          <>
            {problem.sprays.length > 1 && <p className="use-one">{tt.useOne}</p>}
            <div className="sprays">
              {problem.sprays.map((s, i) => (
                <div
                  className={`spray ${i === 0 && activeKey === 'spray' ? 'saying' : ''}`}
                  data-say={i === 0 ? 'spray' : undefined}
                  key={s.name}
                >
                  <div className="spray-name">
                    <span className="spray-letter">{String.fromCharCode(65 + i)}</span>
                    {s.name}
                  </div>
                  <div className="doses">
                    {s.perLitre && (
                      <div className="dose">
                        <strong>{s.perLitre}</strong>
                        <span>{tt.perLitre}</span>
                      </div>
                    )}
                    <div className="dose">
                      <strong>{s.perAcre}</strong>
                      <span>{tt.perAcre}</span>
                    </div>
                  </div>
                  <p className="wait">
                    <ClockIcon size={18} /> {s.wait ? tt.waitDays(s.wait) : tt.checkLabel}
                  </p>
                </div>
              ))}
            </div>
            <p className="acre-note">{tt.acreNote(problem.litresPerAcre)}</p>
          </>
        )}

        {problem.organic && (
          <div className="organic">
            <LeafIcon size={22} />
            <div>
              <span className="organic-label">{tt.organic}</span>
              <strong>{problem.organic.name}</strong> · {doseText(problem.organic, tt)}
            </div>
          </div>
        )}

        {problem.sprays.length > 0 && (
          <div className={`safety ${activeKey === 'safety' ? 'saying' : ''}`} data-say="safety">
            <ShieldIcon size={22} />
            <p>{tt.safety}</p>
          </div>
        )}
        {problem.sprays.length > 0 && weather}
      </section>

      <div className="action-row">
        {problem.sprays.length > 0 && (
          <button className="btn soft" onClick={onShop}>
            <ShopIcon size={22} /> {tt.showShop}
          </button>
        )}
        <a className="btn whatsapp" href={shareHref} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={22} /> {tt.share}
        </a>
      </div>

      {alternatives.length > 0 && (
        <p className="alt">
          {tt.couldAlsoBe}: <strong>{alternatives.map((a) => a.name).join(', ')}</strong>
        </p>
      )}

      <ExpertCard tt={tt} tone={problem.severe ? 'urgent' : 'calm'} />
      <p className="disclaimer">{tt.disclaimer}</p>
      </div>
    </article>
  );
}
