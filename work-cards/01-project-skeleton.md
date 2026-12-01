# Work Card 01 — Project Skeleton

## Goal

Create a running Vite + React app with the page shell, design tokens, loaded fonts, and the Header band. No data, no form, no list yet.

## Inputs

- `build-blueprint.md` → Architecture Summary, File and Folder Expectations, Design Direction Summary
- `design.md` → Color / Contrast Rules, Typography Feel, Layout Rules (page frame, header band)
- `architecture.md` → Stack Decision, File Expectations

## Files likely touched

- `package.json`, `index.html`, `vite.config.js`, `.gitignore`
- `src/main.jsx`, `src/App.jsx`
- `src/components/Header.jsx`
- `src/styles/global.css`, `src/styles/app.css`

## Instructions for the coding agent

1. Scaffold a Vite React (JavaScript) app in place, at the project root, using the react + vite template. Keep it minimal.
2. Set the page title to "Deadline Docket" and add the Inter + Space Mono Google Fonts links with `display=swap` in `index.html`.
3. In `global.css`: write a small reset, define the exact CSS variables from the blueprint token table (`--paper`, `--ink`, `--ink-muted`, `--accent`, `--danger`, `--surface`, `--radius`, shadow tokens), set `body` background to `--paper`, text to `--ink`, and set font-family stacks with system fallbacks (`Inter` → system sans; `Space Mono` → `ui-monospace, monospace`).
4. Create `Header.jsx` rendering: app name "Deadline Docket" (Space Mono, `clamp(1.75rem, 5vw, 2.5rem)`), a one-line purpose ("A small assignment tracker that keeps your deadlines sorted."), and a mono label `SAVED IN THIS BROWSER ONLY`. End the band with a 2px black rule.
5. In `app.css`: add the centered column layout (`max-width: 880px`, page padding 24px/16px) and header band styles.
6. `App.jsx` renders `<Header />` inside the page column. No other sections.
7. Add a `.gitignore` with `node_modules` and `dist`.

## What not to do

- No form, no list, no assignment data, no `localStorage` yet.
- No router, no state library, no TypeScript, no CSS framework, no icon library.
- No gradients, blur, soft shadows, or colors outside the token table.
- Do not initialize Git and do not deploy.
- Do not write copy with marketing claims or invented numbers.

## Done when

- `npm run dev` starts and serves the app.
- The page shows the paper background, the app name, the purpose line, and the `SAVED IN THIS BROWSER ONLY` label.
- Both fonts load (Space Mono visibly used for the heading).
- Browser console has zero errors.

## Verification steps

1. `npm run dev` → open the printed localhost URL.
2. Confirm background is `#F5F1E8`, text is near-black, heading is monospace.
3. Confirm the header rule is visible and the label text is present.
4. Open DevTools console → no errors.
5. Check the Network/font panel shows Inter and Space Mono requests.

Design check: header band follows `design.md` mood, spacing, typography, and page-frame rules; zero gradients or blurred shadows introduced.

## Localhost test before continuing

After this card, the learner should test:

- `npm run dev` starts and the page loads at localhost without errors.
- "Deadline Docket", the purpose line, and "SAVED IN THIS BROWSER ONLY" are all visible.
- The heading looks monospace and the page background is off-white paper.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after the header renders and verification passes. Do not add the form or any data logic.

## Status

Done — 2026-12-01. Scaffolded Vite + React (JS) at project root; tokens, fonts (Inter + Space Mono), Header band, page column, `.gitignore`, `npm run build` passes, dev server on `http://localhost:5173/`. Learner localhost QA pending.
