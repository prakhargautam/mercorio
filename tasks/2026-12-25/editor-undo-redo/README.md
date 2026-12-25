# Keep undo and redo history consistent in a settings editor

## Task brief

A settings editor supports undo and redo. After undoing an edit and making a different change, the old redo action is still available. Clear the abandoned future when committing a new edit and preserve ordinary undo and redo behavior.

## Setup

Use Node.js 20 or later.

```sh
npm install
npm run dev
npm test
```

Change the view density, undo it, then edit the title. Inspect the Redo button.

## Work plan

1. Reproduce the old redo action after a new edit.
2. Trace the past, present, and future values.
3. Clear future history when committing a new change.
4. Verify undo and redo still work for a straight sequence of edits.
5. Run the focused tests.

## Completion checks

- Undo restores the previous settings.
- Redo reapplies an undone edit.
- A new edit after undo disables the abandoned redo path.
- Empty history is handled safely and focused tests pass.

## Narration script

“I’ll undo a density change and make a different edit. I’ll inspect the history state, clear the abandoned redo path on commit, and verify both straight edits and branched history.”

The settings are synthetic. Adapt the narration to your actual work and check the official Project Odin Writer Guidelines before recording or submitting.
