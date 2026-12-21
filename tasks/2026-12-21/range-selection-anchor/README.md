# Preserve range selection across sorted and filtered rows

## Task brief

A project table supports individual selection, but Shift clicking a second row selects only that row. Add range selection using stable project IDs and the current visible order. Keep selections outside the visible list and start a new anchor when the old anchor is filtered out.

## Setup

Use Node.js 20 or later.

```sh
npm install
npm run dev
npm test
```

Click a checkbox, then Shift click a later row. Reverse the order or filter the list to explore the behavior.

## Work plan

1. Reproduce the missing range selection and inspect the current selection state.
2. Track the anchor by ID and find both endpoints in the visible rows.
3. Add the inclusive range without removing existing selections.
4. Fall back to an individual selection if the anchor is no longer visible.
5. Run the included tests and check reverse order and filtering manually.

## Completion checks

- Shift clicking selects the inclusive visible range.
- Sorting changes the range to match the displayed order.
- Hidden selections are retained and a missing anchor is handled.
- Individual selection and clearing still work.

## Narration script

“I’ll select a row and Shift click another to reproduce the missing range. I’ll trace the anchor and visible row order, then verify selection after reversing and filtering the table.”

All project data is synthetic. Adapt the narration to the work you actually perform and check the official Project Odin Writer Guidelines before recording or submitting.
