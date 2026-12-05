# 🛡️ SCAMRADAR

**"Don't just detect the scam. Expose the trap."**

A web app for Malaysian families to investigate suspicious SMS, WhatsApp and
email messages, understand the scam tactics used, and warn each other.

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
| Results | `/results` | Animated risk gauge, verdict, every matched rule explained, what to do next |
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

## Project structure

```
scamradar/
├── server.js              # Express server (routes only)
├── engine.js              # 12 transparent scam-detection rules
├── public/
│   ├── index.html         # Homepage
│   ├── investigate.html   # Investigation page
│   ├── results.html       # Results page
│   ├── shield.html        # Family Shield page
│   ├── css/style.css      # Dark navy + amber/red cybersecurity theme
│   └── js/                # i18n (EN/BM), page logic
└── package.json
```

## Disclaimer

Educational tool for the ILMUcode Jom Bina Hackathon. If you have lost money
to a scam, call the **National Scam Response Centre at 997** immediately.
