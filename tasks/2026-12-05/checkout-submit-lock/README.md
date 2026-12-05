# Prevent duplicate checkout submissions

## Task brief
A slow checkout request can be sent more than once when the submit action is triggered repeatedly. Add a reliable in-flight guard so rapid clicks or Enter presses create one request, and restore the action after success or failure.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Click Place order repeatedly while the simulated request is pending.

## Work plan and completion checks
1. Reproduce multiple submission attempts during the pending interval.
2. Add a synchronous in-flight guard that covers click and keyboard submission.
3. Keep the button state and status message aligned with request state.
4. Release the guard after both success and failure.
5. Run tests and verify one attempt is recorded for repeated activation.

Done when one in-flight checkout can be started at a time and the form can be submitted again after the request settles.

## Narration script
“I’ll trigger the checkout action repeatedly while its request is pending and inspect the attempt count. I’ll add an in-flight guard that handles rapid activation, then verify the guard clears after the request completes.”

Synthetic order details only. Check the official Project Odin Writer Guidelines before recording or submitting.
