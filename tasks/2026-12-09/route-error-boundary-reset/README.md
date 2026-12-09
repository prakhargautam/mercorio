# Reset route error state when the page changes

## Task brief
A route-level error fallback stays visible even after the user navigates to a different section. Reset the failed boundary state when the route key changes, while keeping the fallback for the current failed route.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Simulate a render failure, then use the section navigation.

## Work plan and completion checks
1. Trigger the route fallback on Overview.
2. Navigate to Reports and reproduce the fallback persisting.
3. Reset the boundary only when the route identity changes.
4. Confirm navigating within the same route does not hide the current failure.
5. Run tests and verify the new route renders normally.

Done when a failed route shows its fallback, a route change clears the failed state, and the next route can render independently.

## Narration script
“I’ll trigger the route error fallback and then navigate to another section. I’ll trace how route changes interact with the boundary state, reset the failed state when the route key changes, and verify the fallback remains scoped to the failing route.”

Synthetic route content only. Check the official Project Odin Writer Guidelines before recording or submitting.
