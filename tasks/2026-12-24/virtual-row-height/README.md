# Correct virtual list positions when a row expands

## Task brief

A windowed project list reserves the same height for every row. Expanding a row causes the next row to overlap it and makes the scroll range inaccurate. Account for the expanded row when calculating positions and total list height.

## Setup

Use Node.js 20 or later.

```sh
npm install
npm run dev
npm test
```

Expand the first project and inspect the row below it. Scroll to see the windowed list.

## Work plan

1. Reproduce the overlap by expanding a project row.
2. Inspect the row offsets and reserved heights.
3. Use the expanded height for the matching row and accumulate offsets from the actual heights.
4. Check the list height and visible rows after expanding and collapsing.
5. Run the included tests.

## Completion checks

- Expanded content does not overlap the next row.
- Collapsing a row restores the compact positions.
- Scrolling reaches the final project and the focused tests pass.

## Narration script

“I’ll expand a project and inspect the overlap. I’ll trace the layout offsets, reserve space for the expanded row, and check the positions and scroll range after collapsing it.”

All project content is synthetic. Adapt the narration to the work you perform and check the official Project Odin Writer Guidelines before recording or submitting.
