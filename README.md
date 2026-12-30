# portfolio-website-v2

Compact engineering portfolio for **Keerthana Shivakumar**, built as one unified 4-block page covering distributed systems, applied AI, and platform engineering.

## Layout (4 Blocks)

1. **Header & Compact Hero** — Square portrait (`public/avatar.jpg`) with `KS` monogram fallback, location, one-line intro, brief first-person framing, Resume PDF **View** + **Download** actions, privacy-safe **Copy email / Reveal** control, GitHub, LinkedIn, and a single condensed education & AWS certification strip.
2. **Experience** — JPMorgan Chase (Software Engineer I & Intern) with outcome pills, concise bullets (inline `<details>` for additional context), and stack chips.
3. **Projects** — 2-column desktop grid (`PM.ai`, `API Contract Debugger`, `Payments Support Assistant`, `AI Document Discrepancy Detection`) with outcome pills, inline `<details>` expansion, stack chips, and links.
4. **Footer** — Quiet **Currently / Open to** note with repeat utility actions.

## Key Details

- **Single source of truth:** Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update copy, roles, projects, credentials, or links without touching JSX.
- **Light / Dark theme toggle:** _Warm Paper & Pine_ tokens in [`src/index.css`](src/index.css), initialized flash-free via `index.html` and persisted in `localStorage`.
- **Static assets:**
  - `public/avatar.jpg` — Square profile photo (`320×320` optimized JPEG) layered over a `KS` monogram placeholder fallback.
  - `public/resume.pdf` — Served directly to **View** (`target="_blank"`) and **Download** actions.
- **Privacy-first email:** Stored split (`user` / `domain`) in `src/data/portfolio.ts` and assembled only on click—never rendered as plain text or `mailto:` in initial HTML or JS literals.
- **Zero heavy runtime dependencies:** Only `react` and `react-dom` (inline SVGs, native `<details>`, CSS transitions).

## Development & Verification

```bash
npm install
npm run dev         # Start local Vite dev server
npm run typecheck   # Strict TypeScript check (tsc --noEmit)
npm run lint        # ESLint 9 flat config check
npm run build       # Typecheck + production bundle in dist/
npm run preview     # Preview production dist/ locally
```

## Deployment (Vercel)

Connect this repository to Vercel with the default **Vite** preset (`npm run build`, output directory `dist`). `vercel.json` configures immutable caching for `/assets/*` and SPA fallback rewrites.
