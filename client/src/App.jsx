import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { t, speechLang, buildSpeechParts, EXAMPLES, questionLanguage, buildAdviceSpeech, buildHelpSpeech } from './i18n.js';
import {
  useListener, useMicLevel, speak, speakParts, stopSpeaking, speechInputSupported, hasVoiceFor, useVoicesReady,
  setServerVoice, prefetchSpeech,
} from './speech.js';
import { yesOrNo } from './yesno.js';
import { CROP_SYMPTOM_CHIPS, TAGS, CROPS, PROBLEM_BY_ID } from '../../server/knowledge.js';
import { diagnose, diagnosePhoto, getHealth, STATIC_SITE } from './api.js';
import {
  loadLang, saveLang, loadHistory, addToHistory, setFollowUp, dueFollowUp, introDone, markIntroDone,
} from './store.js';
import {
  Header, MicButton, LiveTranscript, TypeBox, CropChips, ExpertCard, Thinking, Footer, Examples,
} from './components/Parts.jsx';
import Answer from './components/Answer.jsx';
import { ShopCard, Intro } from './components/Overlays.jsx';
import { AdviceStarter, AdviceCard, HelpCard, WeatherCheck, PhotoButton, PhotoCard, photoToJpeg } from './components/Extras.jsx';
import { CheckIcon, RedoIcon, BackIcon, CropIcon, AlertIcon } from './components/Icons.jsx';

const CROP_IDS = Object.keys(CROPS);

const EMPTY_CONTEXT = { text: '', crop: null, tags: [], attempt: 0 };

export default function App() {
  const [lang, setLang] = useState(loadLang);
  const tt = t(lang);
  const sLang = speechLang(lang);

  const [phase, setPhase] = useState('home');
  const [ctx, setCtx] = useState(EMPTY_CONTEXT);
  const [result, setResult] = useState(null);
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [notice, setNotice] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [activeKey, setActiveKey] = useState(null);
  const [mode, setMode] = useState('offline');
  const [voice, setVoice] = useState('browser');
  const [history, setHistory] = useState(loadHistory);
  const [followReply, setFollowReply] = useState(null);
  const [shopOpen, setShopOpen] = useState(false);
  const [introOpen, setIntroOpen] = useState(() => !introDone());
  const [photo, setPhoto] = useState(null); // { url, status: 'checking' | 'noai' | 'unclear' }
  const failCount = useRef(0);
  const voicesReady = useVoicesReady();

  // Async callbacks (speech ending, results arriving) read the latest phase here.
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  useEffect(() => {
    getHealth().then((h) => {
      const natural = h.voice === 'bhashini' || h.voice === 'sarvam';
      setServerVoice(natural);
      setVoice(natural ? h.voice : 'browser');
      setMode(h.mode === 'ai' ? 'ai' : 'offline');
    });
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    saveLang(lang);
  }, [lang]);

  // ------------------------------------------------------------------ voice out
  const quiet = useCallback(() => {
    stopSpeaking();
    setSpeaking(false);
    setActiveKey(null);
  }, []);

  // say(text, then, langCode): speaks in langCode (default: the chosen language)
  const say = useCallback(
    (text, then, langCode) => {
      setSpeaking(true);
      speak(text, langCode ? speechLang(langCode) : sLang, {
        onEnd: () => {
          setSpeaking(false);
          then?.();
        },
      });
    },
    [sLang],
  );

  const readAnswer = useCallback(
    (res, T) => {
      setSpeaking(true);
      speakParts(buildSpeechParts(res.problem, T), sLang, {
        onPart: setActiveKey,
        onEnd: () => {
          setSpeaking(false);
          setActiveKey(null);
        },
      });
    },
    [sLang],
  );

  // ------------------------------------------------------------------ voice in
  // startRef lets earlier callbacks start listening without a circular dependency.
  const startRef = useRef(() => {});
  const cancelRef = useRef(() => {});

  // L = the language to answer in (the question's language).
  const handleResult = useCallback(
    (res, usedCtx, L = lang) => {
      setResult(res);
      const T = t(L);
      if (res.onDevice) setNotice(T.offline);
      switch (res.status) {
        case 'need_crop':
          setPhase('ask_crop');
          say(T.askCrop, null, L);
          break;
        case 'need_symptom':
          setPhase('ask_symptom');
          say(T.askSymptom, null, L);
          break;
        case 'unsure':
          setPhase('unsure');
          say(`${T.unsureTitle}. ${T.unsureText}`, null, L);
          break;
        case 'advice':
          setPhase('advice');
          say(buildAdviceSpeech(res, T), null, L);
          break;
        case 'help':
          setPhase('help');
          say(buildHelpSpeech(T), null, L);
          break;
        case 'answer': {
          setPhase('confirm');
          // Download the answer's voice now, so it plays instantly after "yes".
          prefetchSpeech(buildSpeechParts(res.problem, T), speechLang(L));
          const signs = res.heard.length ? res.heard.map((h) => h.label).join(', ') : usedCtx.text;
          // Ask "is this right?" out loud, then listen for "yes" / "no".
          say(
            T.confirmSpeech(res.crop.name, signs),
            () => {
              if (phaseRef.current === 'confirm' && speechInputSupported) startRef.current();
            },
            L,
          );
          break;
        }
        default:
          setPhase('home');
      }
    },
    [lang, say],
  );

  const submit = useCallback(
    async ({ addText = '', crop, tag, fresh = false } = {}) => {
      quiet();
      setNotice('');
      const from = fresh ? { ...EMPTY_CONTEXT, crop: selectedCrop } : ctx;
      const next = {
        text: [from.text, addText].filter(Boolean).join(' ').trim(),
        crop: crop ?? from.crop,
        tags: tag ? [...new Set([...from.tags, tag])] : from.tags,
        attempt: from.attempt + 1,
      };
      setCtx(next);
      setPhase('thinking');
      // Reply in the language of the question: Telugu text → Telugu, Hindi → Hindi.
      const L = questionLanguage(addText) ?? lang;
      if (L !== lang) setLang(L);
      const res = await diagnose({ ...next, lang: L });
      handleResult(res, next, L);
    },
    [ctx, selectedCrop, lang, handleResult, quiet],
  );

  const confirmYes = useCallback(() => {
    if (!result || result.status !== 'answer') return;
    cancelRef.current();
    setPhase('answer');
    setNotice('');
    setHistory(addToHistory({ text: ctx.text, lang, result }));
    readAnswer(result, tt);
  }, [result, ctx.text, lang, readAnswer, tt]);

  const goHome = useCallback(() => {
    cancelRef.current();
    quiet();
    setPhase('home');
    setCtx(EMPTY_CONTEXT);
    setResult(null);
    setNotice('');
    setShopOpen(false);
    failCount.current = 0;
  }, [quiet]);

  const onSpoken = useCallback(
    (text) => {
      failCount.current = 0;
      const current = phaseRef.current;
      if (current === 'confirm') {
        const answer = yesOrNo(text);
        if (answer === 'yes') confirmYes();
        else if (answer === 'no') {
          // Start over and listen for the new description right away.
          goHome();
          setTimeout(() => startRef.current(), 200);
        } else setNotice(tt.notYesNo);
        return;
      }
      const followUp = current === 'ask_crop' || current === 'ask_symptom';
      submit({ addText: text, fresh: !followUp });
    },
    [submit, confirmYes, goHome, tt],
  );

  const onMicError = useCallback(
    (code) => {
      // While waiting for yes/no, silence just means "use the buttons".
      if (phaseRef.current === 'confirm') {
        if (code === 'no-speech') setNotice(tt.notYesNo);
        return;
      }
      let msg;
      if (code === 'no-speech') {
        failCount.current += 1;
        msg = failCount.current >= 2 ? tt.stillUnclear : tt.didntHear;
      } else if (code === 'not-allowed' || code === 'service-not-allowed') msg = tt.micDenied;
      else if (code === 'unsupported' || code === 'language-not-supported') msg = tt.noMic;
      else if (code === 'network') msg = tt.networkError;
      else msg = tt.didntHear;
      setNotice(msg);
      say(msg);
    },
    [tt, say],
  );

  const { listening, interim, start, stop, cancel } = useListener({ lang: sLang, onFinal: onSpoken, onError: onMicError });
  const level = useMicLevel(listening);

  const startListening = useCallback(() => {
    quiet();
    setNotice('');
    start();
  }, [quiet, start]);
  startRef.current = startListening;
  cancelRef.current = cancel;

  const leave = () => {
    goHome();
  };

  const speakAgain = () => {
    goHome();
    setTimeout(() => startRef.current(), 200);
  };

  // Switching language re-asks the server so every word on screen changes too.
  const changeLang = async (code) => {
    quiet();
    setLang(code);
    if (['confirm', 'answer', 'ask_crop', 'ask_symptom'].includes(phase) && ctx.attempt > 0) {
      const res = await diagnose({ ...ctx, lang: code });
      if (res.status === result?.status) setResult(res);
    }
  };

  const finishIntro = () => {
    markIntroDone();
    setIntroOpen(false);
    say(tt.introSpeech);
  };

  // ------------------------------------------------------------------ follow-up
  const due = useMemo(() => dueFollowUp(history), [history]);
  const answerFollowUp = (value) => {
    if (!due) return;
    setHistory(setFollowUp(due.id, value));
    const msg = value === 'better' ? tt.gladBetter : tt.notBetterText;
    setFollowReply({ value, msg });
    say(msg);
  };

  const voiceMissing = voicesReady && !hasVoiceFor(sLang);

  // Saved answers are shown in the language chosen *now*, not the one used when asked.
  const problemName = (saved) => PROBLEM_BY_ID[saved.problem.id]?.name[lang] ?? saved.problem.name;
  const cropName = (saved) => CROPS[saved.crop.id]?.name[lang] ?? saved.crop.name;

  // Leaf photo → AI check (only when the server has the AI key).
  const onPhoto = async (file) => {
    quiet();
    cancelRef.current();
    setNotice('');
    let jpeg;
    try {
      jpeg = await photoToJpeg(file);
    } catch {
      setPhoto({ url: null, status: 'unclear' });
      setPhase('photo');
      say(tt.photoUnclear);
      return;
    }
    if (STATIC_SITE || mode !== 'ai') {
      setPhoto({ url: jpeg.dataUrl, status: 'noai' });
      setPhase('photo');
      say(tt.photoNoAi);
      return;
    }
    setPhoto({ url: jpeg.dataUrl, status: 'checking' });
    setPhase('photo');
    const res = await diagnosePhoto({ image: jpeg.base64, lang, crop: selectedCrop });
    if (phaseRef.current !== 'photo') return; // farmer left the screen meanwhile
    if (!res || res.status === 'help' || res.status === 'unsure') {
      setPhoto({ url: jpeg.dataUrl, status: res ? 'unclear' : 'noai' });
      say(res ? tt.photoUnclear : tt.photoNoAi);
      return;
    }
    const photoCtx = { text: '', crop: res.crop?.id ?? selectedCrop, tags: res.heard?.map((h) => h.tag) ?? [], attempt: 1 };
    setCtx(photoCtx);
    handleResult(res, photoCtx);
  };

  const openHistory = async (h) => {
    quiet();
    const savedCtx = {
      text: h.text,
      crop: h.result.crop.id,
      tags: h.result.heard.map((x) => x.tag),
      attempt: 1,
    };
    setCtx(savedCtx);
    let shown = h.result;
    if (h.lang !== lang) {
      const fresh = await diagnose({ ...savedCtx, lang });
      if (fresh.status === 'answer' && fresh.problem.id === h.result.problem.id) shown = fresh;
    }
    setResult(shown);
    setPhase('answer');
  };
  const cropChoices = CROP_IDS.map((id) => ({ id, name: CROPS[id].name[lang] }));
  const busy = phase === 'thinking';

  // ------------------------------------------------------------------ views
  let body;
  if (phase === 'thinking') {
    body = (
      <div className="center-stage">
        <LiveTranscript text={ctx.text} />
        <Thinking tt={tt} />
      </div>
    );
  } else if (phase === 'confirm' && result?.status === 'answer') {
    body = (
      <section className="card confirm">
        <p className="eyebrow">{tt.youSaid}</p>
        <blockquote className="quote">{ctx.text || result.heard.map((h) => h.label).join(', ')}</blockquote>
        <p className="eyebrow">{tt.iUnderstood}</p>
        <div className="understood">
          <span className="pill crop-pill">
            <CropIcon crop={result.crop.id} size={18} /> {result.crop.name}
          </span>
          {result.heard.map((h) => (
            <span className="pill tag-pill" key={h.tag}>
              {h.label}
            </span>
          ))}
        </div>
        <h2 className="question">{tt.isRight}</h2>
        <div className="btn-row">
          <button className="btn primary" onClick={confirmYes}>
            <CheckIcon size={22} /> {tt.yes}
          </button>
          <button className="btn ghost" onClick={speakAgain}>
            <RedoIcon size={20} /> {tt.speakAgain}
          </button>
        </div>
        {speechInputSupported && (
          <div className="ask-voice">
            <MicButton
              tt={tt}
              listening={listening}
              onStart={startListening}
              onStop={stop}
              small
              level={level}
              hint={tt.sayYesNo}
            />
          </div>
        )}
        <LiveTranscript text={listening ? interim : ''} />
        {notice && <p className="notice">{notice}</p>}
        {voiceMissing && <p className="voice-note">{tt.noVoice}</p>}
      </section>
    );
  } else if (phase === 'answer' && result?.status === 'answer') {
    body = (
      <>
        <Answer
          tt={tt}
          result={result}
          speaking={speaking}
          activeKey={activeKey}
          onListen={() => readAnswer(result, tt)}
          onStopListen={quiet}
          onShop={() => {
            quiet();
            setShopOpen(true);
          }}
          voiceMissing={voiceMissing}
          weather={<WeatherCheck tt={tt} onSpeak={(text) => say(text)} />}
        />
        <button className="btn primary wide sticky-cta" onClick={leave}>
          {tt.newQuestion}
        </button>
      </>
    );
  } else if (phase === 'ask_crop' || phase === 'ask_symptom') {
    const isCrop = phase === 'ask_crop';
    body = (
      <section className="card ask">
        {ctx.text && <blockquote className="quote small">{ctx.text}</blockquote>}
        <h2 className="question">{isCrop ? tt.askCrop : tt.askSymptom}</h2>
        <p className="hint">{isCrop ? tt.askCropHint : tt.askSymptomHint}</p>
        {isCrop ? (
          <CropChips choices={cropChoices} selected={null} onPick={(id) => submit({ crop: id })} big />
        ) : (
          <div className="symptom-chips">
            {(result?.symptomChoices ?? []).map((s) => (
              <button key={s.tag} className="symptom-chip" onClick={() => submit({ tag: s.tag })}>
                {s.label}
              </button>
            ))}
          </div>
        )}
        <div className="ask-voice">
          <span className="hint">{tt.orSpeak}</span>
          <MicButton tt={tt} listening={listening} disabled={busy} onStart={startListening} onStop={stop} small level={level} />
        </div>
        <LiveTranscript text={listening ? interim : ''} />
        {notice && <p className="notice">{notice}</p>}
        <TypeBox tt={tt} onSubmit={(v) => submit({ addText: v })} disabled={busy} />
        <button className="link-btn" onClick={leave}>
          <BackIcon size={18} /> {tt.back}
        </button>
      </section>
    );
  } else if (phase === 'advice' && result?.status === 'advice') {
    body = (
      <>
        <AdviceCard
          tt={tt}
          lang={lang}
          advice={result}
          speaking={speaking}
          onListen={() => say(buildAdviceSpeech(result, tt))}
          onStop={quiet}
          onAsk={(q) => submit({ addText: q, fresh: true })}
        />
        <button className="btn primary wide sticky-cta" onClick={leave}>
          {tt.newQuestion}
        </button>
      </>
    );
  } else if (phase === 'help') {
    body = (
      <>
        <HelpCard tt={tt} lang={lang} onAsk={(q) => submit({ addText: q, fresh: true })} />
        <button className="btn primary wide sticky-cta" onClick={leave}>
          {tt.newQuestion}
        </button>
      </>
    );
  } else if (phase === 'photo' && photo) {
    body = (
      <>
        <PhotoCard tt={tt} photo={photo.url} status={photo.status} onPhoto={onPhoto} />
        <button className="btn ghost wide" onClick={leave}>
          <BackIcon size={18} /> {tt.back}
        </button>
      </>
    );
  } else if (phase === 'unsure') {
    body = (
      <section className="card unsure">
        <AlertIcon size={34} />
        <h2 className="question">{tt.unsureTitle}</h2>
        <p>{tt.unsureText}</p>
        <ExpertCard tt={tt} tone="urgent" />
        <button className="btn ghost wide" onClick={speakAgain}>
          <RedoIcon size={20} /> {tt.speakAgain}
        </button>
      </section>
    );
  } else if (phase === 'history') {
    body = (
      <section className="history">
        <div className="history-head">
          <button className="icon-btn" onClick={leave} aria-label={tt.back}>
            <BackIcon />
          </button>
          <h2>{tt.history}</h2>
        </div>
        {history.length === 0 ? (
          <p className="empty">{tt.noHistory}</p>
        ) : (
          <ul className="history-list">
            {history.map((h) => (
              <li key={h.id}>
                <button
                  onClick={() => openHistory(h)}
                >
                  <CropIcon crop={h.result.crop.id} size={30} />
                  <span className="h-main">
                    <strong>{problemName(h.result)}</strong>
                    <span className="h-text">“{h.text}”</span>
                  </span>
                  <span className="h-date">
                    {new Date(h.at).toLocaleDateString(lang === 'en' ? 'en-IN' : `${lang}-IN`, { day: 'numeric', month: 'short' })}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  } else {
    body = (
      <section className={`home ${listening ? 'is-listening' : ''}`}>
        {/* Left on laptops / top on phones: the voice panel */}
        <div className="hero">
          <div className="hero-main">
            <h1 className="headline">{tt.headline}</h1>
            <p className="sub">{tt.sub}</p>
            <MicButton tt={tt} listening={listening} disabled={busy} onStart={startListening} onStop={stop} level={level} />
            <LiveTranscript text={listening ? interim : ''} />
          </div>
          {/* "How it works" – only shown on laptops, where there is room */}
          <ol className="hero-steps">
            {tt.sideSteps.map(([title, rest]) => (
              <li key={title}>
                <strong>{title}</strong>
                {rest}
              </li>
            ))}
          </ol>
        </div>

        {/* Right on laptops / below on phones: other ways to ask */}
        <div className="home-tools">
          {due && (
            <div className="followup card">
              {followReply ? (
                <p className="followup-reply">{followReply.msg}</p>
              ) : (
                <>
                  <p className="followup-q">{tt.followUp(cropName(due.result), problemName(due.result))}</p>
                  <div className="btn-row">
                    <button className="btn primary" onClick={() => answerFollowUp('better')}>
                      {tt.better}
                    </button>
                    <button className="btn ghost" onClick={() => answerFollowUp('not_better')}>
                      {tt.notBetter}
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
          {followReply?.value === 'not_better' && <ExpertCard tt={tt} tone="urgent" />}

          {notice && <p className="notice">{notice}</p>}
          {!speechInputSupported && !notice && <p className="notice">{tt.noMic}</p>}

          <div className="crop-pick">
            <p className="eyebrow">{tt.pickCrop}</p>
            <CropChips
              choices={cropChoices}
              selected={selectedCrop}
              onPick={(id) => setSelectedCrop((c) => (c === id ? null : id))}
            />
            {selectedCrop && (
              <div className="quick-signs" key={selectedCrop}>
                <p className="quick-title">{tt.cropPicked(CROPS[selectedCrop].name[lang])}</p>
                <div className="symptom-chips">
                  {CROP_SYMPTOM_CHIPS[selectedCrop].map((tag) => (
                    <button
                      key={tag}
                      className="symptom-chip"
                      disabled={busy}
                      onClick={() =>
                        submit({ addText: TAGS[tag].label[lang], crop: selectedCrop, tag, fresh: true })
                      }
                    >
                      {TAGS[tag].label[lang]}
                    </button>
                  ))}
                </div>
                <p className="hint">{tt.cropPickedHint}</p>
              </div>
            )}
          </div>
          <TypeBox tt={tt} onSubmit={(v) => submit({ addText: v, fresh: true })} disabled={busy} />
          <PhotoButton tt={tt} onPhoto={onPhoto} disabled={busy} />
          <AdviceStarter tt={tt} lang={lang} onAsk={(q) => submit({ addText: q, fresh: true })} disabled={busy} />
          <Examples tt={tt} examples={EXAMPLES} onPick={(text) => submit({ addText: text, fresh: true })} disabled={busy} />
        </div>
      </section>
    );
  }

  return (
    <div className="stage">
      <div className="phone">
        <div className={`app on-${phase}`}>
          <Header tt={tt} lang={lang} onLang={changeLang} onHome={leave} />
          <main className={`main phase-${phase}`}>
            <div className="screen" key={phase}>
              {body}
            </div>
          </main>
          {phase !== 'history' && (
            <Footer
              tt={tt}
              mode={mode}
              voice={voice}
              onHistory={() => {
                cancel();
                quiet();
                setPhase('history');
              }}
              historyCount={history.length}
            />
          )}
        </div>
        {shopOpen && result?.status === 'answer' && <ShopCard tt={tt} result={result} onClose={() => setShopOpen(false)} />}
        {introOpen && <Intro tt={tt} lang={lang} onLang={setLang} onStart={finishIntro} />}
      </div>
    </div>
  );
}
