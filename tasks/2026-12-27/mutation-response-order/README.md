# Keep older save responses from replacing newer edits

## Task brief

A project name editor can receive save responses in a different order from the edits. An older response currently updates the saved name and status after a newer edit. Apply responses only when their revision matches the current draft.

## Setup

Use Node.js 20 or later.

```sh
npm install
npm run dev
npm test
```

Edit and save the name, then immediately edit and save it again. Odd revisions use a slower simulated response.

## Work plan

1. Reproduce a late save response replacing the latest result.
2. Trace the revision captured when each request starts.
3. Ignore responses for an older revision.
4. Check the status when an edit happens during a pending save.
5. Run the focused tests.

## Completion checks

- A response for the current revision updates the saved name.
- An older response cannot replace the latest name or status.
- The current draft survives a late response and focused tests pass.

## Narration script

“I’ll save two names in quick succession and inspect the response order. I’ll compare each response revision with the current draft, then verify that a late response leaves the newer edit intact.”

The project and responses are synthetic. Adapt the narration to your work and check the official Project Odin Writer Guidelines before recording or submitting.
