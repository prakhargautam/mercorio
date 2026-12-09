# Disconnect panel observers when React views unmount

## Task brief
Each analytics panel attaches a ResizeObserver to adapt its layout. When a panel is hidden or removed, its observer stays subscribed to the old element. Return a cleanup function that releases the observation when React unmounts the panel.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Use the Mount/Unmount button to reproduce repeated panel lifecycles.

## Work plan and completion checks
1. Mount and unmount the analytics panel repeatedly.
2. Trace the ResizeObserver registration and cleanup path.
3. Unobserve the exact element during effect cleanup.
4. Verify remounting creates one active observation for the new element.
5. Run tests and confirm the cleanup is called with the observed target.

Done when hiding the panel releases its observer and showing it again observes only the mounted panel.

## Narration script
“I’ll mount and hide the metric panel repeatedly, then trace its ResizeObserver lifecycle. I’ll add cleanup for the exact observed element and verify the observer is released when the React view unmounts.”

Synthetic analytics panel only. Check the official Project Odin Writer Guidelines before recording or submitting.
