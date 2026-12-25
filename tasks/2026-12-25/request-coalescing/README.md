# Share concurrent requests for the same project data

## Task brief

The summary and activity widgets request the same project concurrently and create duplicate API calls. Share the pending promise for each key, then release it when the request settles so later requests can retry or refresh.

## Setup

Use Node.js 20 or later.

```sh
npm install
npm run dev
npm test
```

Load both widgets and inspect the API call count.

## Work plan

1. Reproduce two calls for the same project.
2. Track pending requests by project key.
3. Reuse the pending promise for concurrent callers.
4. Remove the entry after success or failure.
5. Run the focused tests and check the call count.

## Completion checks

- Concurrent calls for one key invoke the fetcher once.
- Different keys remain independent.
- A failed request can be retried and a completed request can refresh.
- The focused tests pass.

## Narration script

“I’ll load both widgets and inspect the duplicate calls. I’ll trace the request lifecycle, share the pending promise by key, and verify cleanup after success and failure.”

Project data is synthetic. Adapt the narration to your actual work and check the official Project Odin Writer Guidelines before recording or submitting.
