# Work Card 06 — Empty State, Counter, Mobile and Accessibility Polish

## Goal

Finish the details that make the tool trustworthy: a real live counter, empty state, screen-reader feedback, visible focus, tap sizes, and a clean 360px layout.

## Inputs

- `design.md` → Mobile Rules, Accessibility Basics, Anti-Slop Rules, Design Verification Checklist
- `build-blueprint.md` → Review Mirror

## Files likely touched

- `src/App.jsx`
- `src/components/AssignmentList.jsx`
- `src/components/EmptyState.jsx`
- `src/components/AssignmentForm.jsx`
- `src/styles/app.css`

## Instructions for the coding agent

1. Ensure the counter line shows real values in the mono uppercase format, e.g. `3 ASSIGNMENTS · 1 OVERDUE`, and add `aria-live="polite"` so changes are announced.
2. Confirm `EmptyState` matches `design.md` (dashed inner border allowed, no illustration, no emoji) and appears whenever the list is empty.
3. Add the permanent `SAVED IN THIS BROWSER ONLY` disclosure if any earlier card dropped it.
4. Focus styling: `outline: 3px solid var(--ink); outline-offset: 2px` on all interactive elements; never remove outlines without a replacement.
5. Mobile pass at 360px: form single column full-width fields, full-width Add button, stacked row controls, `min-height: 44px` on selects and delete, shadow offsets `3px` on mobile.
6. Add `prefers-reduced-motion` handling so press feedback is removed when requested.
7. Check the page at 360px, 768px, and 1280px and fix any overflow, clipping, or unreadable text.
8. Run the `design.md` Design Verification Checklist and fix anything failing.

## What not to do

- Do not add filtering, search, sorting controls, or a dark-mode toggle.
- Do not add an animation library or icon library.
- Do not change the data model, storage key, or sort rules.
- Do not add fake stats, testimonials, or decorative filler.

## Done when

- Counter reflects real numbers and announces changes politely.
- Empty state is clear and on-brand.
- Keyboard tabbing shows a visible focus ring on every control.
- At 360px there is no horizontal scrolling and all controls are tappable.
- The `design.md` verification checklist passes.

## Verification steps

1. `npm run dev` → clear storage → confirm the empty state and `0 ASSIGNMENTS · 0 OVERDUE`.
2. Add items → counter updates.
3. Tab through the form and rows with the keyboard → focus ring visible everywhere.
4. Resize to 360px → no horizontal scroll, controls ≥ 44px.
5. Check no gradients, blur, or soft shadows exist anywhere in `app.css`.
6. Console has zero errors.

Design check: item cards, inputs, update/delete controls, empty state, and mobile stacking follow `design.md`; the full Design Verification Checklist passes.

## Localhost test before continuing

After this card, the learner should test:

- Clearing site data shows the "NOTHING DUE YET" empty state and a zero counter.
- Tab key moves through every field and button with a visible focus ring.
- Narrow the window to phone width: nothing is cut off and there is no sideways scroll.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after polish is verified. Do not start the production build in this card.

## Status

Done — 2026-12-01. Counter now uses real numbers with correct singular/plural plus `aria-live="polite"` and `aria-atomic`; skip link added; `.button:focus-visible` ring added; `overflow-x` guards and `min-width: 0` on page children; ≤400px rules reduce shadow to 3px and make DELETE full width; reduced-motion retained. Grep confirms zero gradients/blur. `npm run build` passes. Learner localhost QA pending.
