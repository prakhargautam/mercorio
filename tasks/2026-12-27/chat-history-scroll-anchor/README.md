# Preserve the reading position when older chat messages load

## Task brief

A conversation loads earlier messages above the visible area. The scroll position stays at its old numeric value, so the reader sees different messages after the prepend. Adjust the scroll position by the added content height.

## Setup

Use Node.js 20 or later.

```sh
npm install
npm run dev
npm test
```

Scroll upward in the conversation and click Load earlier messages.

## Work plan

1. Reproduce the reading position jumping after loading older messages.
2. Inspect the scroll position and content height before and after the prepend.
3. Restore the position using the difference in content height.
4. Check the initial view and both batches of earlier messages.
5. Run the focused tests.

## Completion checks

- The same message remains visible at the same position after a prepend.
- Loading earlier messages can be repeated.
- The initial conversation opens near the latest messages.
- The focused tests pass.

## Narration script

“I’ll scroll into the conversation and load older messages to reproduce the jump. I’ll measure the added height and restore the reading position, then check another prepend.”

All messages are synthetic. Adapt the narration to your work and check the official Project Odin Writer Guidelines before recording or submitting.
