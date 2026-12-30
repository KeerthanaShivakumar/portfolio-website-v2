# portfolio-website-v2

Engineering portfolio for **Keerthana Shivakumar**, tailored for **Software Engineering (SDE 2)**, **AI Engineering**, and **Platform Engineering** roles.

## Stack

- **Vite 5 + React 18 + TypeScript (strict)**
- **Tailwind CSS 3** mapped to semantic CSS custom properties
- **Zero heavy runtime dependencies** (pure inline SVG icons and CSS transitions, no animation libraries)
- **Light / Dark themes** persisted in `localStorage` with flash-free initialization:
  - Light: _Warm Editorial Paper_ (`#FAF9F6` canvas, `#0F5C6E` petrol teal accent)
  - Dark: _Precision Carbon & Slate_ (`#111315` canvas, `#56B4C2` muted steel cyan accent)

## Architecture

All copy, links, experience bullets, projects, publications, skills, education, and UI labels live in a single typed module so content edits never require touching JSX:

```text
├── index.html                  # SEO/OG metadata, font preconnect, flash-free theme script
├── vercel.json                 # Immutable /assets caching & SPA fallback rewrite
├── public/
│   ├── favicon.svg             # Minimal KS monogram
│   ├── robots.txt
│   └── resume.pdf              # (Optional drop-in) static PDF served directly at /resume.pdf
└── src/
    ├── types/portfolio.ts      # Strict TypeScript interfaces
    ├── data/portfolio.ts       # Single source of truth for all content & URLs
    ├── hooks/
    │   ├── useTheme.ts         # Persistent light/dark theme toggle
    │   └── useTrackFilter.ts   # Shareable ?track=swe|ai|platform URL state
    ├── components/             # Modular, low-bloat UI components
    │   ├── Header.tsx
    │   ├── Hero.tsx
    │   ├── TrackPillars.tsx
    │   ├── ExperienceSection.tsx
    │   ├── ProjectsSection.tsx
    │   ├── SkillsSection.tsx
    │   ├── WritingSection.tsx
    │   ├── EducationSection.tsx
    │   ├── Footer.tsx
    │   ├── ResumeView.tsx      # ATS- & print-ready /resume (and /resume.pdf fallback)
    │   ├── TrackBadge.tsx
    │   └── Icons.tsx
    ├── App.tsx
    ├── main.tsx
    └── index.css               # Light/dark tokens, reduced-motion, and @media print styles
```

## Updating Content

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts). Changes automatically propagate to the main portfolio view **and** the print-ready `/resume` view.

## Adding Your Resume PDF

Place your PDF at:

```text
public/resume.pdf
```

Once present, both Vite and Vercel automatically serve the static PDF at `/resume.pdf`. Before a PDF is uploaded, the SPA fallback renders `ResumeView` (a clean, print/PDF-ready 1-page view generated from `src/data/portfolio.ts`) at both `/resume` and `/resume.pdf`.

## Shareable Role-Track Links

Pass the `track` query parameter when sharing targeted links in job applications:

- `/?track=swe` — Focuses Software Engineering (SDE 2)
- `/?track=ai` — Focuses AI Engineering
- `/?track=platform` — Focuses Platform Engineering

Filtering prioritizes matching bullets, projects, writing, and skills without hiding core career history.

## Local Development & Verification

```bash
npm install
npm run dev         # Start local Vite dev server
npm run typecheck   # Strict TypeScript check (tsc --noEmit)
npm run lint        # ESLint 9 flat config check
npm run build       # Typecheck + production bundle in dist/
npm run preview     # Preview production dist/ locally
```

## Deployment (Vercel)

Connect this repository to Vercel using the default **Vite** preset (`npm run build`, output directory `dist`). `vercel.json` handles SPA rewrites for `/resume` and sets immutable caching for `/assets/*`.
