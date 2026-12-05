# SCAMRADAR

**Don't just detect the scam. Expose the trap.**

## 🔴 Live Demo

**Try it now: [https://scamradar-5sj2.onrender.com/](https://scamradar-5sj2.onrender.com/)**

_(Hosted on Render's free tier — if the page takes ~30 seconds to load, the server is waking up. Open it once before demoing.)_

## What is SCAMRADAR?

SCAMRADAR helps Malaysian families investigate suspicious SMS, WhatsApp and
email messages. Paste a message, press **Analyse**, and a transparent,
rule-based engine checks it against 12 known scam patterns (urgency pressure,
fake links, OTP requests, prize scams, threatening "officials", and more).
It shows you the **exact phrases** that triggered each warning, explains the
scam tactic behind it, recommends a safe next step, and rates the message
Low / Medium / High risk. You can then generate a **Family Shield** warning —
a WhatsApp-ready alert in English or Bahasa Melayu — to protect parents, kids
and grandparents. The risk rating is a heuristic signal, never a confirmation
of fraud, and no message content is ever stored.

SCAMRADAR is a scam message investigation tool designed for Malaysian families.
People receive suspicious SMS and WhatsApp messages but often struggle to
identify manipulation tactics — SCAMRADAR exposes them.

## Features
- Suspicious message analysis (transparent, rule-based engine — 12 rules)
- Scam tactic explanations with the exact phrases highlighted
- Safe next-step recommendations for every finding
- Bahasa Melayu and English throughout
- Family Shield: WhatsApp-ready family warnings (EN/BM) with copy button
- Risk levels Low / Medium / High (heuristic — clearly disclosed, not a probability)

## How to run

```bash
cd scamradar
npm install
npm start
```

Then open **http://localhost:3000** in your browser.

## Pages

| Page | URL | What it does |
|------|-----|--------------|
| Home | `/` | Landing page with hero, how-it-works, live stats |
| Investigate | `/investigate` | Paste a message + Analyse button + example scam messages + family safety tips |
| Results | `/results` | Animated risk gauge, verdict, matched rules explained with highlighted phrases, what to do next |
| Family Shield | `/shield?d=...` | Safe, shareable report card for your family (score + rule IDs only, **never** the message text) |
| API | `/api/analyse` (POST), `/api/rules` (GET) | The transparent rule engine as JSON |

## Design principles

- **Transparent, rule-based analysis** — 12 hand-written rules (`engine.js`), no fake AI.
  Every result shows exactly which rules matched and why. Full rulebook at `/api/rules`.
- **No paid APIs, no API keys** — only dependency is Express.
- **Privacy by design** — messages are analysed in memory and never stored in
  any file or database. Share links contain only the score and rule IDs.
- **Never opens links** — links found in messages are displayed as plain text only.
- **EN / BM** — Bahasa Melayu & English, switch with the EN/BM buttons (saved in localStorage).

## Tests

```bash
node test-engine.js          # 5 fictional messages incl. harmless family chat
node test-shield-warning.js  # Family Shield warning generator, EN + BM
```

## Project structure

```
scamradar/
├── server.js              # Express server (routes only)
├── engine.js              # 12 transparent scam-detection rules
├── test-engine.js         # Engine test suite (5 fictional messages)
├── test-shield-warning.js # Family Shield warning tests (EN/BM)
├── public/
│   ├── index.html         # Homepage
│   ├── investigate.html   # Investigation page
│   ├── results.html       # Results page
│   ├── shield.html        # Family Shield page
│   ├── css/style.css      # Dark navy + amber/red cybersecurity theme
│   └── js/                # i18n (EN/BM), page logic
└── package.json
```

## Status
Currently in development.

## Disclaimer

Educational tool for the ILMUcode Jom Bina Hackathon. If you have lost money
to a scam, call the **National Scam Response Centre at 997** immediately.
