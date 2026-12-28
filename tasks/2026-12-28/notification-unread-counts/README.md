# Keep the unread badge accurate across notification pages

## Task brief

The inbox badge represents unread notifications across all pages. Marking a visible notification as read currently replaces the total with the unread count on the current page. Update the global total only when a visible unread item changes to read.

## Setup

Use Node.js 20 or later.

```sh
npm install
npm run dev
npm test
```

Mark the first notification as read and inspect the badge.

## Work plan

1. Reproduce the badge dropping from eight to zero or one.
2. Inspect the page data and the total returned by the inbox service.
3. Decrement the total once for a newly read notification.
4. Handle already read and unknown IDs without changing the total.
5. Run the focused tests and check repeated actions.

## Completion checks

- Marking one unread item decreases the global count by one.
- Other pages remain represented in the badge.
- Repeated or unknown actions leave the count unchanged.
- The focused tests pass.

## Narration script

“I’ll mark a notification as read and compare the badge with the global total. I’ll trace the page update, preserve the count across pages, and verify repeated actions.”

The notifications are synthetic. Adapt the narration to your work and check the official Project Odin Writer Guidelines before recording or submitting.
