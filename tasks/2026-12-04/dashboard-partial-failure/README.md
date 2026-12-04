# Keep dashboard panels visible when one API fails

## Task brief
A synthetic analytics dashboard loads each metric from a separate endpoint. The page-level state currently becomes an error when any one panel fails, hiding successful data. Keep successful panels visible and let users retry only the failed panel.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

The Revenue panel starts in an error state; Signups and Active users already have results.

## Work plan and completion checks
1. Reproduce the whole dashboard switching to an error because Revenue failed.
2. Keep panel results independent instead of using a page-level early return.
3. Show successful values alongside the failed panel’s retry action.
4. Retry Revenue without resetting the successful panels.
5. Run tests and verify loading is visible only for the panel being retried.

Done when one panel’s error does not hide other results and its retry does not restart the full dashboard.

## Narration script
“I’ll inspect the dashboard with one failed metric and two successful ones. I’ll trace how the page-level state is derived, isolate each panel’s loading and error state, then retry the failed panel and verify the successful data remains visible.”

All analytics values are synthetic. Check the official Project Odin Writer Guidelines before recording or submitting.
