# Work Card 04 — Update and Delete Item

## Goal

Make each row controllable: change status, change priority (which can re-order the list), and delete an assignment. Still in memory only.

## Inputs

- `build-blueprint.md` → Data / State / Storage Rules (sort, overdue, mutation rules)
- `design.md` → Component Style (dropdowns, delete button, done styling)

## Files likely touched

- `src/App.jsx`
- `src/components/AssignmentItem.jsx`
- `src/components/AssignmentList.jsx`
- `src/lib/assignments.js`

## Instructions for the coding agent

1. Add `onStatusChange(id, status)`, `onPriorityChange(id, priority)`, and `onDelete(id)` handlers in `App`, each using `setAssignments(prev => ...)` and returning a new array (`map`/`filter`), never mutating.
2. Make the row status and priority `<select>` elements controlled and call the handlers on change.
3. Wire the `DELETE` button to `onDelete`, keeping its `aria-label` including the title.
4. Add `isOverdue(assignment)` to `lib/assignments.js` and use it in `AssignmentItem` to show the OVERDUE chip and red due-date treatment.
5. Ensure the rendered list is `sortAssignments(...)` so a priority change on tied dates visibly re-orders.
6. Apply done styling: line-through title, reduced opacity, shadow offset reduced to 1px.

## What not to do

- No `localStorage` yet.
- Do not add confirmation modals, undo, toasts, or animations.
- Do not add filters or search.
- Do not duplicate sort logic inside `AssignmentItem`.

## Done when

- Changing status updates the row immediately and re-styles done items.
- Changing priority on two same-date items swaps their order.
- Deleting removes the row and updates the counter.
- Overdue appears only for past-dated, not-done items.

## Verification steps

1. `npm run dev` → add two assignments with the same due date but different priorities.
2. Change one priority so it outranks the other → order swaps.
3. Mark an item done → line-through and reduced shadow.
4. Set a past due date and leave status not done → OVERDUE chip + red date.
5. Delete a row → it disappears and the counter decreases.
6. Console has zero errors.

Design check: status/priority dropdowns and delete control match `design.md` component styling; done and overdue states follow the specified treatments.

## Localhost test before continuing

After this card, the learner should test:

- Changing a status dropdown visibly updates the card (done items get struck through).
- Changing a priority on a due-date tie re-orders the list.
- The DELETE button removes the card and lowers the counter.
- An overdue item shows the red OVERDUE chip.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after row controls work in memory. Do not add persistence.

## Status

Done — 2026-12-01. Added `handleStatusChange`, `handlePriorityChange`, `handleDelete` in `App` (all functional, immutable `map`/`filter`); row selects controlled and wired; DELETE wired with title-based `aria-label`; `isOverdue` used for chip + red date; done styling already in CSS. `npm run build` passes. Learner localhost QA pending.
