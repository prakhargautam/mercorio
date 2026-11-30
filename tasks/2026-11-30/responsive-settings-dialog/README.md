# Settings dialog backdrop interaction task

Synthetic React + TypeScript modal settings panel.

## Task brief

Clicking inside the dialog closes it because the backdrop handler treats every bubbled click as a backdrop click. Restrict dismissal to clicks on the backdrop itself while preserving the Done button behavior.

## Run

Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Open the dialog and click a checkbox, panel whitespace, the dimmed area, and Done.

## Work plan and checks

1. Click inside the panel and reproduce the unexpected close.
2. Inspect event bubbling and the target/currentTarget relationship.
3. Close only when the backdrop itself was clicked.
4. Verify inner controls still work and the explicit Done action closes.
5. Run unit tests and test with pointer and keyboard.

Done when panel interactions do not dismiss the dialog and backdrop or Done does.

## Narration

"I'll open the dialog and click its controls to reproduce the unintended dismissal. Then I'll inspect how click events bubble, limit dismissal to the backdrop target, and verify inner controls and explicit close behavior."

## Odin note

Synthetic settings UI. Check the official Writer Guidelines before recording.
