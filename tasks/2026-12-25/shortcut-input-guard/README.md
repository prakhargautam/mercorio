# Keep the search shortcut out of text fields

## Task brief

The workspace uses / to focus project search. The global handler also intercepts / while someone writes a note. Restrict the shortcut to non editable targets so text entry works normally.

## Setup

Use Node.js 20 or later.

```sh
npm install
npm run dev
npm test
```

Type a slash in Project notes, then press / with the page focused.

## Work plan

1. Reproduce the shortcut stealing focus from the notes field.
2. Inspect the key handler and its event target.
3. Skip the shortcut for inputs, textareas, and editable content.
4. Verify the shortcut still focuses search from the page.
5. Run the focused tests.

## Completion checks

- Typing / in an editable field preserves the field focus and text.
- Pressing / on the page focuses search.
- The focused tests pass.

## Narration script

“I’ll type a slash in the notes field and inspect why focus moves. I’ll trace the global key handler, exclude editable targets, and check that the page shortcut still works.”

The workspace content is synthetic. Adapt the narration to your actual work and check the official Project Odin Writer Guidelines before recording or submitting.
