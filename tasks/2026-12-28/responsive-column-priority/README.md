# Respect column priorities in a responsive project table

## Task brief

The table switches between all columns and the first column at one breakpoint. This hides the required Actions column on narrow layouts and ignores individual column thresholds. Use the column configuration to determine visibility.

## Setup

Use Node.js 20 or later.

```sh
npm install
npm run dev
npm test
```

Move the preview width slider below 768 pixels.

## Work plan

1. Reproduce the missing Actions column at narrow widths.
2. Inspect the column configuration and visibility function.
3. Keep required columns visible and apply minimum widths to optional columns.
4. Preserve the configured column order.
5. Run the focused tests and check the preview at each threshold.

## Completion checks

- Project and Actions remain visible at every preview width.
- Team and Status appear at their configured thresholds.
- Columns retain their configured order and focused tests pass.

## Narration script

“I’ll narrow the table and inspect the missing actions. I’ll trace the column configuration, apply each column’s visibility rules, and verify the preview at the breakpoints.”

All projects are synthetic. Adapt the narration to your work and check the official Project Odin Writer Guidelines before recording or submitting.
