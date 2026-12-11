# Daily Hadith

A single-page web app that shows one authentic hadith a day — Arabic text,
English translation, narrator, source, and a short reflective explanation —
generated with Google Gemini and cached locally for the rest of the day.

Live build: Vite static output in `dist/`, deployable to any static host.

---

## Features

- **One hadith per day** — the result is cached under today's date, so repeat
  visits are instant and do not spend API quota.
- **Structured AI output** — the Gemini call uses a JSON response schema and is
  parsed into a typed `Hadith` record (Arabic, translation, narrator, source,
  explanation).
- **Manual refresh** — "New hadith" bypasses the cache and fetches a fresh one.
- **Graceful failure** — storage errors and API errors surface as an inline
  message plus an error boundary; the app never renders a blank screen.
- **Bilingual typography** — Amiri for Arabic, Lato for Latin text.
- **Mobile-first layout** — single column, large touch targets, no horizontal
  scroll on small screens.

---

## Stack

| Layer | Technology |
|---|---|
| Build | Vite 6 |
| UI | React 19 + TypeScript 5.8 |
| AI | `@google/genai` (Gemini) |
| Storage | `localStorage` behind a safe wrapper (`utils/storage.ts`) |
| Styling | Plain CSS + Google Fonts (Amiri, Lato) |

---

## Quick start

```bash
git clone https://github.com/alizafarbati/Daily-Hadith.git
cd Daily-Hadith
npm ci

# create .env.local with your key (see the table below)
# VITE_GEMINI_API_KEY=...

npm run dev        # -> http://localhost:5173
```

Production build:

```bash
npm run build      # writes dist/
npm run preview    # serves dist/ locally
```

---

## Environment variables

Vite only exposes variables prefixed with `VITE_`, and **those values are inlined
into the client bundle**. Treat the key as public.

| Variable | Required | Purpose |
|---|:--:|---|
| `VITE_GEMINI_API_KEY` | yes | Gemini API key used by `services/geminiService.ts` |

Hardening checklist for the key (also documented in `.env.example`):

1. Google Cloud Console → **Application restrictions** → HTTP referrers, limited
   to your deployed domain.
2. **API restrictions** → allow only the *Generative Language API*.
3. For anything beyond a demo, proxy the request through a serverless function
   so the key never ships to the browser.

---

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Type-check-free production build into `dist/` |
| `npm run preview` | Serve the built bundle locally |

There is no test runner in this project yet; validation is the production build
plus a manual smoke test of the dev server.

---

## Project layout

```
Daily-Hadith/
├── index.html              # Vite entry, font preloads
├── index.tsx               # React root
├── App.tsx                 # Daily fetch + cache + refresh orchestration
├── types.ts                # Hadith type
├── components/
│   ├── HadithCard.tsx      # Arabic + translation + metadata
│   ├── NewHadithButton.tsx
│   ├── Header.tsx / Footer.tsx
│   ├── LoadingSpinner.tsx
│   ├── ErrorMessage.tsx
│   └── ErrorBoundary.tsx
├── services/geminiService.ts  # Prompt, JSON schema, API call, parse
├── utils/storage.ts           # try/catch-wrapped localStorage helpers
├── public/favicon.svg
└── vite.config.ts             # `@` alias -> project root
```

---

## How the daily fetch works

1. On mount, `App` reads `dailyHadith` from `localStorage`.
2. If the cached record's `date` equals today's `Date.toDateString()`, it is used
   as-is — no network call.
3. Otherwise `fetchDailyHadith()` prompts Gemini for one authentic hadith with a
   strict JSON schema, parses the response, and caches it under today's date.
4. Errors from the API or from storage are caught individually, so a full
   `localStorage` (quota) or a blocked origin still renders the hadith.

---

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| `API key not valid` on load | `VITE_GEMINI_API_KEY` missing, or the key is restricted to a different referrer |
| The same hadith returns after a refresh | Expected — the cache is keyed to the current date. Use **New hadith** to force a fresh call |
| Blank page after `npm run build` on a sub-path host | The default `base` is `/`. Set `base` in `vite.config.ts` to your sub-path |
| Fonts do not load offline | Amiri/Lato come from Google Fonts; self-host them for offline use |
| `favicon.svg` 404 in an old checkout | `public/favicon.svg` was added later; rebuild |

---

## Contributing

Keep the JSON schema in `services/geminiService.ts` and the `Hadith` type in
`types.ts` in sync — the parser trusts the schema. Run `npm run build` before
opening a pull request.

## Security

See [SECURITY.md](SECURITY.md) for reporting. Never commit `.env` files; the
bundled key is public by construction, so restrict it server-side.

## License

MIT — see [LICENSE](LICENSE).
