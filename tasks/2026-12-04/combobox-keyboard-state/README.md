# Keep combobox keyboard focus and selection distinct

## Task brief
The team picker has an accessible combobox shell, but keyboard movement can land on disabled options and Home/End do nothing. Implement predictable ArrowUp/ArrowDown wrapping, skip disabled choices, and support Home and End while keeping active focus separate from the committed selection.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Focus the picker and use the keyboard. Engineering is intentionally unavailable.

## Work plan and completion checks
1. Reproduce focus moving onto the disabled Engineering option.
2. Implement ArrowUp and ArrowDown movement that skips disabled options.
3. Add Home and End handling for the first and last enabled choices.
4. Keep the active option distinct from the selected value until Enter commits it.
5. Run tests and verify active option announcements and Escape behavior.

Done when disabled options cannot receive keyboard focus, navigation wraps predictably, and Escape closes the list without changing the selection.

## Narration script
“I’ll use the team picker with the keyboard to reproduce focus landing on an unavailable option. I’ll trace the active index logic, add enabled-option navigation and Home/End support, then verify that focus and the committed selection stay separate.”

Synthetic labels only. Check the official Project Odin Writer Guidelines before recording or submitting.
