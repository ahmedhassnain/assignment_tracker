# Work Card 07 — Github Vercel Proof

## Goal

Prove the project builds and ships: a clean production build, a README, then a GitHub repo and a live Vercel URL that passes the same add → refresh → delete proof.

## Inputs

- `build-blueprint.md` → Proof Ladder, 60-Second Explanation Template
- `prompts/08-github-vercel-proof.md`
- `project-brief.md` → Proof Target

## Files likely touched

- `README.md`, `.gitignore`, `package.json` (build script sanity only)

## Instructions for the coding agent

1. Run `npm run build` and fix any errors or meaningful warnings.
2. Run `npm run preview` and re-run the add → refresh → delete → refresh proof against the preview build.
3. Write `README.md` covering: what the app does, the stack, how to run it locally (`npm install`, `npm run dev`, `npm run build`), and an explicit "same browser only" storage limitation note.
4. Confirm `.gitignore` excludes `node_modules` and `dist`.
5. Initialize Git and make a first commit only if the learner explicitly approves it in this card.
6. Give the learner the exact steps and commands to create the GitHub repo and import it into Vercel; do not deploy on their behalf without approval.
7. After the live URL exists, re-run the full proof list on the live URL and record the results in `build-status.md`.

## What not to do

- Do not add analytics, secrets, environment variables, or API keys.
- Do not force-push, rewrite history, or create empty commits.
- Do not claim the site is live until the learner confirms the URL loads in their browser.
- Do not add serverless functions or API routes.

## Done when

- `npm run build` succeeds.
- `npm run preview` passes the full proof list.
- `README.md` is written and honest about the storage limit.
- The GitHub repo and Vercel deployment are done (or a trainer-accepted fallback proof is recorded).

## Verification steps

1. `npm run build` → exits successfully.
2. `npm run preview` → add an item, refresh, confirm it persists, delete it, refresh, confirm it stays gone.
3. Read `README.md` and confirm it states the same-browser storage limit.
4. Open the live Vercel URL → repeat the add/refresh/delete proof.
5. `git status` is clean after the intended commit.

Design check: the live URL renders identical styling to localhost, with no missing fonts or broken hard-shadow borders.

## Localhost test before continuing

After this card, the learner should test:

- `npm run build` finishes without errors.
- `npm run preview` shows the app and persists an item across a refresh.
- The live Vercel URL loads and passes the same add → refresh → delete test.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after the repo and live proof are confirmed by the learner. Do not add features after shipping.

## Status

Not started
