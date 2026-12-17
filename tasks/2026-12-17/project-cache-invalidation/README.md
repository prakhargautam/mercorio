# Refresh project lists after detail mutations

## Task brief
Archiving a project updates its detail view, but cached project lists still show it as active. Invalidate the changed project detail and the related project-list queries after the mutation so overview cards and filters refresh.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Click Archive project and inspect the displayed invalidation keys.

## Work plan and completion checks
1. Archive the project from its detail view.
2. Reproduce the overview list remaining stale.
3. Invalidate both the individual project query and project list queries.
4. Keep unrelated caches such as user settings untouched.
5. Run tests and confirm the list reflects the archived status after refresh.

Done when a project mutation refreshes its detail and affected project lists without clearing unrelated cache data.

## Narration script
“I’ll archive the project and compare its detail state with the overview list. I’ll trace the query invalidation after the mutation, add the affected list key, and verify unrelated cached settings remain untouched.”

Synthetic project data only. Check the official Project Odin Writer Guidelines before recording or submitting.
