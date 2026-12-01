# Restore saved form drafts without losing edits

## Task brief
A profile contact form restores a saved draft asynchronously. If someone types while restore is pending, the late response overwrites those newer edits. Preserve dirty fields and restore values only into untouched fields.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Click “Restore saved draft,” then immediately edit the email field before the restore finishes.

## Work plan and completion checks
1. Reproduce a late draft response replacing a value entered by the user.
2. Track which fields changed while restoration was pending.
3. Merge restored values into untouched fields only.
4. Verify the saved name still appears while the edited email remains intact.
5. Run the focused tests and confirm the UI shows the merged values.

Done when the latest user edit wins for dirty fields and untouched fields still receive saved values.

## Narration script
“I’ll start draft restoration and type before the response arrives. I’ll trace how the saved values merge into the form, protect fields edited during the wait, and verify both dirty and untouched field behavior with tests.”

This project uses synthetic data only. Check the official Project Odin Writer Guidelines before recording or submitting.
