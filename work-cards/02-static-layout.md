# Work Card 02 — Static Layout

## Goal

Render the full page structure with hard-coded sample content: the add form block, the counter line, and three assignment cards. Nothing is interactive yet and nothing is stored.

## Inputs

- `design.md` → Layout Rules (form band, list band), Component Style, Mobile Rules
- `build-blueprint.md` → Architecture Summary, Data model shape

## Files likely touched

- `src/App.jsx`
- `src/components/AssignmentForm.jsx`
- `src/components/AssignmentList.jsx`
- `src/components/AssignmentItem.jsx`
- `src/components/EmptyState.jsx`
- `src/styles/app.css`

## Instructions for the coding agent

1. Build `AssignmentForm` with visible `<label>`s for Title, Course, Due date, Status, Priority, and a yellow primary button labelled `Add assignment`. Status default `Not started`, priority default `Medium`. The form does nothing on submit yet (prevent default).
2. Build `AssignmentItem` to render one assignment object as a card: title, `OVERDUE` chip slot, course + `DUE YYYY-MM-DD` line, a status `<select>`, a priority `<select>`, and a `DELETE` button. Use `aria-label` on the delete button that includes the title.
3. Build `AssignmentList` to map an array of assignments into `AssignmentItem`s, and render `EmptyState` when the array is empty.
4. Build `EmptyState` with the mono heading `NOTHING DUE YET` and the sentence from `design.md`, inside a bordered block.
5. In `App`, hard-code a local constant array of three sample assignments (one past-due and undone to show the OVERDUE chip, one in progress, one done) and render the header, form band, counter line, and list.
6. Style the form, cards, inputs, selects, chips, and empty state exactly per `design.md`: 2px black borders, radius 2px, `4px 4px 0` hard shadows on blocks, `2px 2px 0` on controls, yellow only on the primary button, red only on OVERDUE, mono labels uppercase `0.75rem` with `0.08em` letter-spacing.
7. Add the `@media (min-width: 640px)` rules for the two-column form and side-by-side row controls.

## What not to do

- No `useState`, no handlers, no `localStorage`. Inputs and selects may be uncontrolled.
- Do not implement add, delete, or any state change.
- Do not add filtering, search, or sorting logic (hard-code the array in the intended order).
- No gradients, blur, soft shadows, emoji, or extra colors.
- Do not restructure the component tree from the blueprint.

## Done when

- The page shows header → form → counter line → three cards, all styled per `design.md`.
- The OVERDUE chip appears on the past-due undone sample only.
- The done sample shows line-through title and reduced shadow.
- Layout is correct at desktop and stacks correctly below 640px.

## Verification steps

1. `npm run dev` → confirm all four bands render in order.
2. Confirm the primary button is yellow and is the only yellow element.
3. Confirm OVERDUE is red and appears on exactly one card.
4. Resize to 360px → form stacks, controls wrap, no horizontal scroll.
5. Console has zero errors (React may warn about uncontrolled inputs only if something is wrong).

Design check: form block, item cards, input and select styling, delete affordance, empty state, and mobile stacking follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- The add form with all five fields and the yellow "Add assignment" button is visible.
- Three sample cards render with one red OVERDUE chip.
- At narrow window width the form fields stack and the cards stay readable.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop once the static layout matches the design. Do not wire any interactivity.

## Status

Done — 2026-12-01. Components built: `AssignmentForm`, `AssignmentItem`, `AssignmentList`, `EmptyState`; `App` renders header → form → counter → 3 sample cards with one OVERDUE. Full neo-brutalist styling in `app.css`, no gradient/blur. `npm run build` passes. Learner localhost QA pending.
