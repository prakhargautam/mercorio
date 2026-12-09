# Keep sticky actions clear of mobile safe areas

## Task brief
The mobile checkout’s fixed action bar and scroll content ignore the device’s bottom safe-area inset. On a phone with a home indicator, the button or the last form section can sit underneath system UI. Include the inset in both the action offset and content clearance.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Use a narrow viewport and scroll to the bottom of the delivery form.

## Work plan and completion checks
1. Inspect the final form section and fixed action bar on a phone-sized viewport.
2. Reproduce content or the CTA being obscured by the bottom inset.
3. Include safe-area space in the action offset and content padding.
4. Preserve the layout on devices with no inset.
5. Run tests and confirm the last field remains scrollable above the footer.

Done when the action bar clears the home indicator and the page has enough bottom padding to scroll the final content above it.

## Narration script
“I’ll scroll the delivery form to its last field on a narrow viewport and inspect the fixed action bar. I’ll trace the bottom spacing calculation, include the safe-area inset for both the bar and content, and verify the zero-inset case.”

Synthetic checkout form only. Check the official Project Odin Writer Guidelines before recording or submitting.
