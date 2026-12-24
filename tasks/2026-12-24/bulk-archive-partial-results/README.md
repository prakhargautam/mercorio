# Reconcile partial results after archiving projects

## Task brief

A bulk archive action can succeed for some projects and fail for others. The current interface removes every selected row after the request. Remove only projects confirmed as archived and keep failed projects selected for retry.

## Setup

Use Node.js 20 or later.

```sh
npm install
npm run dev
npm test
```

Select Atlas and Beacon, then archive them. The first simulated request for Beacon fails.

## Work plan

1. Reproduce the failed project disappearing from the list.
2. Inspect the per-project response and the current selection.
3. Remove only IDs with a successful archive result.
4. Retain failed selections and retry them.
5. Run the included tests and check the resulting list.

## Completion checks

- Successful projects disappear from the active list.
- Failed projects remain visible and selected.
- Retrying the remaining selection can succeed.
- The focused tests pass.

## Narration script

“I’ll archive two projects and inspect the mixed response. I’ll trace how the list and selection are updated, keep failed projects available for retry, and verify the successful rows are removed.”

All project data is synthetic. Adapt the narration to the work you perform and check the official Project Odin Writer Guidelines before recording or submitting.
