# Bulk selection across filters task

Synthetic React + TypeScript project list with team filtering and checkboxes.

## Task brief

Select a project, change the team filter, and select another project. The first selection disappears because the handler replaces all selected IDs with the currently visible selection. Preserve selections across filters and keep the selected count accurate.

## Run

Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Select an item in Design, then switch to Research and select another.

## Work plan and checks

1. Select rows under one filter and switch to another.
2. Reproduce hidden selections being discarded.
3. Update selection by stable project ID without replacing unrelated IDs.
4. Verify unchecking removes only that ID.
5. Run tests and check selected count across filters.

Done when filtering changes the visible rows but not other selected project IDs.

## Narration

"I'll select a project, change the team filter, and select another to reproduce the lost selection. Then I'll trace the selection update, preserve IDs outside the visible set, and verify check and uncheck behavior across filters."

## Odin note

Synthetic project entries only. Check the official Writer Guidelines before recording.
