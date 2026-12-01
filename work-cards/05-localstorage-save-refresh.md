# Work Card 05 — localStorage Save and Refresh

## Goal

Persist assignments to `localStorage` so the list survives a refresh, and recover safely from missing or corrupt data.

## Inputs

- `architecture.md` → Storage Logic, Verification Notes
- `build-blueprint.md` → Data / State / Storage Rules (storage rules, key name)

## Files likely touched

- `src/lib/storage.js`
- `src/App.jsx`

## Instructions for the coding agent

1. Create `src/lib/storage.js` exporting `STORAGE_KEY = 'deadline-docket.assignments.v1'`, `isValidAssignment(value)`, `loadAssignments()`, and `saveAssignments(list)`.
2. `loadAssignments` wraps `JSON.parse` in `try/catch`, verifies `Array.isArray`, filters with `isValidAssignment`, returns `[]` on any failure, and logs a single `console.warn` (never throws).
3. `saveAssignments` wraps `localStorage.setItem` in `try/catch` so quota or private-mode failures do not crash the app.
4. In `App`, load once in a `useEffect` with `[]` dependencies and set state from the result.
5. In `App`, save in a `useEffect` on `[assignments]`.
6. Never read `localStorage` at module top level.

## What not to do

- Do not change the storage key or add a second key.
- Do not add migration logic.
- Do not write to storage during the initial load before state is set (avoid clobbering existing data with `[]`).
- Do not add export/import, sync, or cookies.

## Done when

- Adding items writes the key in DevTools → Application → Local Storage.
- Refreshing restores the exact same items, statuses, priorities, and order.
- Deleting an item persists after refresh.
- Corrupting the stored value manually shows the empty state instead of a crash.

## Verification steps

1. `npm run dev` → DevTools shows `deadline-docket.assignments.v1` after adding an item.
2. Refresh → items and their statuses/priorities remain.
3. Delete an item → refresh → it stays gone.
4. In DevTools, set the key's value to `"not json"` → reload → app loads with an empty state and one console warning.
5. Console shows no errors in the normal path.

Design check: the `SAVED IN THIS BROWSER ONLY` label is visible and the persisted state does not break any `design.md` styling.

## Localhost test before continuing

After this card, the learner should test:

- Add an item, refresh the browser, and confirm it is still there.
- Change a status, refresh, and confirm the change stuck.
- Delete an item, refresh, and confirm it did not come back.
- Break the stored value in DevTools, reload, and confirm the page still loads with the empty state.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop once refresh persistence is proven. Do not move on to polish or deployment.

## Status

Done — 2026-12-01. Added `lib/storage.js` (`STORAGE_KEY`, `isValidAssignment`, `loadAssignments`, `saveAssignments`, both guarded by try/catch); `App` loads once on mount and saves on `[assignments, isLoaded]` so the initial `[]` never clobbers saved data. `npm run build` passes. Learner localhost QA pending.
