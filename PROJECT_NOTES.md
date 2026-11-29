# Project Notes — `my-first-portfolio`

Internal reference notes from exploring the codebase.

## 1. Tech Stack & Configuration

- **Framework**: Next.js `16.4.2` (App Router) + React `19.3.0` + TypeScript `5`
- **Styling**: Tailwind CSS v4 (`@tailwindcss/turbopack`), `lucide-react` (`^1.59.0`)
- **Fonts**: `Geist` and `Geist_Mono` via `next/font/google` in `app/layout.tsx`
- **Scripts** (`package.json`): `dev` (`next dev`), `build` (`next build`), `start` (`next start`), `lint` (`eslint`)
- **Next.js Config** (`next.config.ts`):
  - `experimental.agentFeedback: true`
  - `cacheComponents: true`
  - `partialPrefetching: true`
  - `images.remotePatterns`: allows `https://avatars.githubusercontent.com`
  - `turbopack.rules`: processes `*.css` with `@tailwindcss/turbopack`
- **Agent Rule** (`AGENTS.md`): Next.js 16 has breaking changes vs older versions—check `node_modules/next/dist/docs/` before writing Next.js-specific code.

## 2. Directory Structure

```text
app/
  favicon.ico
  globals.css         # Tailwind v4 import, dark theme tokens (#07090e), glass/grid/radial utilities
  layout.tsx          # RootLayout, Geist fonts, SEO/OG/Twitter metadata
  page.tsx            # Client entry rendering all sections + ResumeModal state
components/
  Navbar.tsx          # Sticky nav, availability status, Resume modal trigger
  Hero.tsx            # Above-the-fold intro, value prop, CTAs, stats
  About.tsx           # Background & engineering story
  Skills.tsx          # Frontend, Backend, Tools, and Currently Mastering
  Projects.tsx        # Category filter + project cards grid
  ProjectModal.tsx    # Detailed case study modal (recruiterFormula & keyFeatures)
  RecruiterProof.tsx  # Recruiter checklist & GitHub proof
  Contact.tsx         # 1-click email copy + contact form
  Footer.tsx          # Footer links & Resume trigger
  ResumeModal.tsx     # Interactive resume preview, print, and text download
  BrandIcons.tsx      # Custom SVG icons (GitHub, LinkedIn, Twitter)
data/
  portfolio-data.json # Single source of truth for profile, skills, projects, checklist, education
types/
  portfolio.ts        # TypeScript interfaces (PortfolioData, ProfileData, ProjectItem, etc.)
public/
  projects/           # SVG thumbnails: bazar-dor.svg, northstar-auth.svg, fitlog.svg, bpl-dream.svg
```

## 3. Data & Content Model

- All portfolio content lives in `data/portfolio-data.json` and is typed via `types/portfolio.ts` (`PortfolioData`).
- **Projects** (`projects` array, 4 items):
  1. `bazar-dor` — *Full Stack* (live Vercel URL + GitHub)
  2. `northstar-auth` — *Auth & Systems* (`liveUrl` currently points to GitHub)
  3. `fitlog-tracker` — *Frontend & TS* (`liveUrl` currently points to GitHub)
  4. `bpl-dream-team` — *Frontend & TS* (`liveUrl` currently points to GitHub)
- Each project includes `recruiterFormula` (`realProblem`, `realUsersData`, `authAndRoles`, `surprisingFeature`, `whatIWouldImprove`) and `keyFeatures`.

## 4. Notable Implementation Details & Caveats

- **All-Client Rendering**: `app/page.tsx` and every component (except `BrandIcons.tsx`) start with `"use client"`. If Server Components are needed later, `isResumeOpen` state can be moved into a smaller client wrapper.
- **Contact Form (`components/Contact.tsx`)**: `handleSubmit` currently simulates submission with `setTimeout(..., 800)` and resets local state—there is no backend API route or email integration wired up yet.
- **Resume Download (`components/ResumeModal.tsx`)**: `handleDownload` reads `data.profile` and `data.experienceEducation`, but its `Core Technologies` and `Featured Full-Stack Projects` sections are hardcoded in the template string rather than mapped from `data.skills` / `data.projects`. Keep them in sync or refactor to generate dynamically from `data`.
- **Section Headers**: Several section badges reference slide numbers (e.g., `PDF SLIDE 5`, `PDF SLIDE 6 & 7`), reflecting the design rubric the portfolio was structured around.
