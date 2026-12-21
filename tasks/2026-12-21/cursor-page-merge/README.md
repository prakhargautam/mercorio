# Merge overlapping pages in a project list

## Task brief

A paginated project directory receives a page containing a project already in the list. Loading or retrying the page appends duplicates. Merge by project ID, update the existing record with the latest data, and append new projects in response order.

## Setup

Use Node.js 20 or later.

```sh
npm install
npm run dev
npm test
```

Load the next page, then retry it to reproduce duplicate rows.

## Work plan

1. Inspect the two synthetic API pages and identify the overlapping ID.
2. Trace how the next page is merged into the list.
3. Update existing records in place by position and append only new IDs.
4. Retry the same page and check that the list remains stable.
5. Run the included tests.

## Completion checks

- Each project ID appears once.
- Existing rows retain their order and receive updated names.
- Retrying a page leaves the merged list unchanged.
- The focused tests pass.

## Narration script

“I’ll load the next page twice and inspect the duplicate project rows. I’ll trace the merge by project ID, preserve the existing order, and verify that a retry updates records without adding duplicates.”

All project data is synthetic. Adapt the narration to the work you actually perform and check the official Project Odin Writer Guidelines before recording or submitting.
