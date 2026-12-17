# Replay offline actions once and in creation order

## Task brief
A mobile workspace queues actions while offline. On reconnect, already acknowledged actions must be skipped and pending work must replay in creation order so later changes do not run before the setup they depend on. The current replay selection skips completed IDs but preserves an arbitrary storage order.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

The queue is deliberately stored newest-first and includes one action already synced.

## Work plan and completion checks
1. Inspect the queue order and the completed action marker.
2. Reproduce pending work replaying in the wrong order.
3. Exclude actions already acknowledged by their idempotency IDs.
4. Sort the remaining actions by creation time, oldest first.
5. Run tests and verify all-complete queues produce no replay work.

Done when replay skips acknowledged actions, preserves dependency order, and never resends completed work.

## Narration script
“I’ll inspect the queued offline actions and compare their storage order with their creation times. I’ll preserve the completed-ID guard, sort pending actions oldest first, then verify the replay batch with tests.”

Synthetic actions only. Check the official Project Odin Writer Guidelines before recording or submitting.
