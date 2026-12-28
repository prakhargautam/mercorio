# Detect changes against saved settings

## Task brief

The settings form compares object references to decide whether to enable Save. After changing a setting and restoring its original value, Save stays enabled. Compare the setting values against the saved baseline.

## Setup

Use Node.js 20 or later.

```sh
npm install
npm run dev
npm test
```

Change the digest or frequency, then restore the original value.

## Work plan

1. Reproduce the Save button staying enabled after a revert.
2. Inspect how the draft and saved settings are compared.
3. Compare the relevant setting values.
4. Save a change and verify the new baseline is clean.
5. Run the focused tests.

## Completion checks

- Save is enabled when a setting differs from the saved value.
- Reverting all settings disables Save.
- Saving establishes the new baseline and the focused tests pass.

## Narration script

“I’ll change a setting and restore it to reproduce the enabled Save button. I’ll trace the dirty state comparison, compare the actual values, and check the baseline after saving.”

The settings are synthetic. Adapt the narration to your work and check the official Project Odin Writer Guidelines before recording or submitting.
