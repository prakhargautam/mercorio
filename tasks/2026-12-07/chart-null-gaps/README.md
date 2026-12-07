# Preserve missing values as gaps in a time-series chart

## Task brief
The analytics chart treats missing telemetry as a zero observation. This invents data, changes the reported average, and draws a false drop. Preserve null gaps in the plotted series and calculate summaries from observed values only.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

The second day has no telemetry and should appear as a gap.

## Work plan and completion checks
1. Compare the chart and average for the four-day sample.
2. Reproduce the missing day being treated as a zero.
3. Preserve null values so the visualization can render a gap.
4. Exclude missing observations from the average but preserve real zero values.
5. Run tests and verify the chart distinguishes gaps from zeros.

Done when missing data does not create a false zero point or distort the observed average.

## Narration script
“I’ll inspect the chart’s missing day and compare its average with the observed values. I’ll trace how null values enter the plotting data, preserve them as gaps, and verify missing values remain distinct from genuine zeros.”

Synthetic metrics only. Check the official Project Odin Writer Guidelines before recording or submitting.
