# Krishi Vaani · కృషి వాణి

**A voice-first crop doctor for small farmers in Andhra Pradesh and Telangana.**

A farmer taps one big button and describes the crop problem in Telugu, Hindi or English, or a mix of them. Krishi Vaani repeats back what it understood and asks for confirmation. It then **speaks the answer** in the farmer's language: the likely pest or disease, what to do, which spray to use, the dose per litre and per acre, how many days to wait before harvest, and safety precautions. If the problem is serious, or the app is not sure, it says so and offers a one-tap call to the **Kisan Call Centre (1800-180-1551)**. It does not guess.

> Built for *India Runs on Voice*, a Scaler × Wispr Flow hackathon (Round 2 prototype).

---

**Live demo (no install):** https://krishi-vaani-one.vercel.app/
This version runs fully in the browser: the same expert engine is built into the app, and it uses the browser's voice. Open it in Microsoft Edge to hear Telugu.

## Run it (one command)

```bash
docker compose up --build
```

Then open **http://localhost:3000** in **Microsoft Edge** or **Google Chrome**.

> **🔊 To hear the Telugu voice, open the app in Microsoft Edge** (or Chrome on an Android phone). Edge has a free natural Telugu voice built in. Desktop Chrome has no Telugu voice, so there the app shows the Telugu text with a note and stays silent instead of playing a wrong-sounding voice. Hindi and English speak in both browsers. Voice input (speech recognition) works in both Edge and Chrome. If the mic does not work in your browser, use the example sentences, the crop sign buttons, or type instead.

- **No API keys are needed.** The app starts and works end to end in *offline expert mode*.
- No `.env` file is needed. `.env.example` lists the optional settings.
- The footer shows which mode is running: *Offline expert list* when no AI key is set, or *AI + expert list* when one is. It also shows the voice: *Bhashini voice* or *Sarvam AI voice* when a voice key is set, or *Browser voice* without one.

### Optional: natural Indian voice

Krishi Vaani can speak in a natural Telugu, Hindi and Indian-English voice. Pick either option and put the values in a `.env` file (copy `.env.example`):

**Bhashini (Government of India, free):**
1. Register at https://bhashini.gov.in/ulca/user/register and confirm your email.
2. Log in and open **My Profile**. Copy your **User ID**, then click **Generate** to make an API key.
3. Set `BHASHINI_USER_ID=...` and `BHASHINI_API_KEY=...`. Optionally set `BHASHINI_VOICE_GENDER=male` for a male voice.

**Sarvam AI Bulbul (free sign-up credits, then paid):**
1. Get an API key at https://dashboard.sarvam.ai.
2. Set `SARVAM_API_KEY=...`. You can change the voice with `SARVAM_SPEAKER`, for example `shubh`, `priya` or `kavya`.

Then run `docker compose up --build` again, or `npm start` without Docker. If both are set, `TTS_PROVIDER` chooses one (default: `bhashini`).

Without a key, the app uses the browser's built-in voice. If the voice service is slow or unreachable, the app also switches to the browser voice automatically, so speaking never breaks.

### Without Docker

```bash
npm install
npm run build
npm start            # http://localhost:3000
```

For development with hot reload, run `npm run dev` (the app is on http://localhost:5173).
Run the engine tests with `npm test`.

---

## The core flow (end to end)

1. **Speak.** Tap the mic and say *"మిరప ఆకులు పైకి ముడుచుకుంటున్నాయి, కింద చిన్న పురుగులు ఉన్నాయి"* ("my chilli leaves are curling upward, small insects underneath"). The words appear live as you speak. Listening stops when you tap again or after a pause.
2. **Follow-up.** If the crop or symptoms are missing, the app asks one short question by voice, with big tap-able choices.
3. **Repeat-back.** *"You said your chilli has leaves curling upward, small insects. Is that right?"* The farmer confirms or speaks again.
4. **Spoken answer.** The problem, steps, spray with dose per litre and per acre, days to wait before harvest, and safety. Shown in big text and read aloud.
5. **Safety net.** Serious problems (for example viruses, late blight or bacterial blight) and unclear input always go to a human expert, with a one-tap call.
6. **History and follow-up.** Every answer is saved on the phone. A week later the app asks *"Last week your chilli had thrips. Is it better now?"* To see this during a demo, open `http://localhost:3000/?followup=now`.

**Also built in:**
- **Crop advice:** ask *"జూలైలో ఏ పంట వేయాలి?"*, *"काली मिट्टी में कौन सी फसल?"* or *"Which crop should I grow this season?"*. The app suggests crops by month, season (kharif / rabi / summer) and soil type (black, red, sandy, clay, alluvial, loamy) for Andhra Pradesh and Telangana, with the sowing time and a tip.
- **Replies in the question's language:** a question written in Telugu gets a Telugu answer, and one in Hindi gets a Hindi answer, whatever language was selected.
- **"Can I spray today?"** On any spray answer, one tap checks the free live forecast (Open-Meteo, no key). If rain is likely in the next 6 hours or the wind is strong, the app says not to spray; otherwise it says it's a good time, in the morning or evening.
- **Leaf photo (needs AI key):** the farmer can take a photo of the damaged leaf. With `ANTHROPIC_API_KEY` set, Claude looks at the photo and picks the problem **only from the expert list**. Without the key, the app says so honestly and offers voice or tap instead.
- **Honest about what it doesn't know:** questions outside crops get a clear *"here's what I can help with"* and the Kisan Call Centre number.
- **Confirm by voice:** after the repeat-back, the farmer can say *"అవును" / "हाँ" / "yes"* or *"కాదు" / "नहीं" / "no"*. No tap needed.
- **Read-aloud highlight:** each part of the answer is highlighted while it is spoken, so slow readers can follow.
- **Show at shop:** a big, simple card with only the medicine name and dose, to show the pesticide shopkeeper.
- **Share on WhatsApp:** sends the full advice to family or the shop in one tap.
- **Works without internet:** the same expert engine is bundled into the app. If the network drops, typed questions and example sentences still get an answer. Voice recognition itself needs internet in Chrome. A service worker lets the app open offline once it has been visited.
- **Try-an-example buttons:** sample sentences in Telugu, Hindi, mixed and English, so anyone can try the full flow without speaking Telugu.
- **First-time welcome:** pick a language and hear a short spoken hello.
- **Live mic level:** on laptops, the listening bars move with the real voice volume. Phones use a gentle animation, because opening the mic twice can break speech recognition on Android.
- **Desktop view:** on a laptop, the app shows inside a phone frame, with a short explanation beside it.

Try these (or type them using "or type instead"):

| Language | Say | Answer |
|---|---|---|
| Telugu | మిర్చి ఆకులు కిందికి ముడుచుకుని మందంగా ఉన్నాయి | Yellow mites |
| Hindi | कपास के पत्ते चिपचिपे हैं और सफेद मक्खी उड़ रही है | Whitefly |
| Mixed | vari polam lo circles ga endipothundi, base lo brown hopper unnayi | Brown planthopper |
| English | tomato has dark water soaked patches and white fungus | Late blight (sends to an expert) |
| English | leaves are curling | Asks which crop, then for more detail |

---

## How it works

```
 Farmer's voice ──► Browser speech-to-text (te-IN / hi-IN / en-IN)
                         │
                         ▼
              POST /api/diagnose  (Node + Express)
                         │
        ┌────────────────┴─────────────────┐
        │ Offline matcher (always)         │  Optional: Claude AI reads
        │ crop + symptom keywords in       │  mixed / mis-heard speech and
        │ Telugu, Hindi, English stems     │  picks ONLY from the same list
        └────────────────┬─────────────────┘
                         ▼
          Expert knowledge base (39 problems, 16 crops)
                         │
                         ▼
     Repeat-back → spoken answer (browser text-to-speech) → history
```

- **Answers only come from a vetted list** (`server/knowledge.js`). The AI cannot invent a pesticide or a dose. It can only choose an entry ID from the list, and the server checks that ID before using it.
- **Crops (16):** chilli, cotton, paddy, tomato, maize, groundnut, red gram, brinjal, onion, Bengal gram, black gram, green gram, sesame, sunflower, jowar, sugarcane. **Problems (39):** thrips, mites, leaf curl virus, fruit rot, pink bollworm, whitefly, jassids, brown planthopper, blast, stem borer, bacterial leaf blight, fruit borer, early blight, late blight, tomato leaf curl virus, fall armyworm, turcicum leaf blight, tikka leaf spot, tobacco caterpillar, pod borer, fusarium wilt, shoot and fruit borer, little leaf, onion thrips, purple blotch, yellow mosaic virus, powdery mildew, phyllody, leaf webber, head borer, Alternaria leaf spot, early shoot borer, red rot.
- **Handling noisy, accented and mixed input:** listening is tap-to-start (never always-on), and matching uses word stems so different Telugu endings still match. Telugu, Hindi and English keywords are checked together, so mixed sentences work. The app always repeats back what it heard. After two unclear tries it suggests typing or calling the Kisan Call Centre.

### Project layout

```
server/
  index.js          Express API + serves the built app on port 3000
  diagnose.js       Offline understanding: crop, symptoms, scoring, response
  ai.js             Optional Claude understanding (only if ANTHROPIC_API_KEY is set)
  knowledge.js      Crop/pest knowledge base in Telugu, Hindi, English
  diagnose.test.js  Engine tests (npm test)
client/src/
  App.jsx           Voice flow: listen → follow-up → confirm → answer → history
  speech.js         Speech recognition + text-to-speech (browser, no keys)
  i18n.js           All UI and spoken text in 3 languages
  components/       Header, mic, answer card, icons
  styles.css        Earthy, sunlight-readable design
```

---

## What it depends on

| Part | Used for | If it gets costly or stops working |
|---|---|---|
| Browser Web Speech API (Chrome) | Voice input (and voice output when there is no Sarvam key) | Free. Typing still works. Next step: Sarvam AI or Bhashini (free Government of India API) speech-to-text for better Telugu recognition |
| Bhashini (optional, free) or Sarvam AI Bulbul (optional) | Natural Telugu, Hindi and English voice | Repeated sentences are cached to save requests and credits. If the service is slow, costly or down, the app falls back to the free browser voice automatically |
| Claude API (optional) | Understanding messy, mixed speech | The app runs fully offline without it, so nothing breaks |
| Knowledge base | All advice | Our own data. Must be reviewed by agriculture officers and KVKs before launch |

## Important

This is a hackathon prototype. Doses are common published recommendations, written assuming about 200 L of spray per acre. **Always follow the product label and confirm with your local agriculture officer before spraying.**
