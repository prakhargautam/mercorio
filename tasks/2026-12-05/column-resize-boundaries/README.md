# Keep resizable table columns within their limits

## Task brief
A synthetic members table lets the Name column be resized, but repeated adjustments can push it below the minimum or beyond the maximum width. Clamp every resize operation to the configured 160–360 pixel range and keep the table usable on narrow screens.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Use the Narrow and Widen controls to reproduce values outside the allowed range.

## Work plan and completion checks
1. Repeatedly narrow and widen the Name column.
2. Reproduce widths below 160px and above 360px.
3. Clamp resize results to the configured bounds.
4. Verify ordinary in-range adjustments remain unchanged.
5. Run tests and check horizontal scrolling on a narrow viewport.

Done when the column stays between 160px and 360px for any resize delta and other columns remain readable.

## Narration script
“I’ll adjust the Name column repeatedly until it crosses its allowed width. I’ll trace the resize calculation, clamp the result to its min and max, then verify both boundaries and an ordinary resize with tests.”

Synthetic member details only. Check the official Project Odin Writer Guidelines before recording or submitting.
