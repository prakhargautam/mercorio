# Show help tooltips on hover and keyboard focus

## Task brief
A design-system help tooltip appears on pointer hover but stays hidden when a keyboard user focuses its trigger. Make visibility respond to both hover and focus, and verify the tooltip remains associated with its control.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Tab to the question-mark control to reproduce the missing hint.

## Work plan and completion checks
1. Compare pointer hover with keyboard focus on the help trigger.
2. Reproduce focus not opening the tooltip.
3. Derive visibility from both hover and focus state.
4. Keep aria-describedby connected while the tooltip is visible.
5. Run tests and verify blur and pointer leave hide it when neither state remains active.

Done when mouse and keyboard users can both reveal the hint and the tooltip is correctly announced.

## Narration script
“I’ll test the help trigger with a pointer and then with the keyboard. I’ll trace the tooltip visibility state, include focus alongside hover, and verify the accessible description follows the visible hint.”

Synthetic form content only. Check the official Project Odin Writer Guidelines before recording or submitting.
