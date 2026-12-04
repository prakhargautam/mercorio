# Dismiss mobile navigation with browser Back

## Task brief
On a narrow screen, opening the navigation drawer adds a history entry. Pressing browser Back should dismiss the drawer first; it currently navigates away from the page while leaving the drawer open. Make drawer dismissal consume the Back action before route navigation.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Open the drawer and press your browser’s Back button to reproduce the issue.

## Work plan and completion checks
1. Open the drawer and press browser Back.
2. Reproduce the route changing while the drawer remains open.
3. Handle Back by closing an open drawer first.
4. Check Back navigates normally when the drawer is already closed.
5. Run tests and verify the close button, scrim, and drawer links still behave correctly.

Done when browser Back closes the drawer without leaving the current page, and a subsequent Back action navigates normally.

## Narration script
“I’ll open the mobile navigation and use browser Back to reproduce the unexpected route change. I’ll trace the history event handling, make an open drawer consume the Back action, and verify normal navigation still works after the drawer closes.”

Synthetic navigation labels only. Check the official Project Odin Writer Guidelines before recording or submitting.
