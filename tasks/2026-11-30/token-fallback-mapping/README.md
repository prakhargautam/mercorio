# Design token fallback mapping task

Synthetic React + TypeScript panel using a partially migrated design token map.

## Task brief

The legacy panel asks for token names that are absent in the new map. Missing values become undefined, leaving the panel without readable foreground or surface colors. Add a fallback mapping that uses the supplied fallback when a token is unavailable.

## Run

Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Inspect the panel with missing legacy token names.

## Work plan and checks

1. Reproduce the unstyled panel.
2. Trace token resolution and the legacy names requested by the component.
3. Return the mapped token when present and a safe fallback when missing.
4. Verify foreground and surface remain readable.
5. Run tests for known and missing tokens.

Done when every missing token resolves to the explicit fallback and known tokens remain unchanged.

## Narration

"I'll inspect the legacy component's requested token names and compare them with the available map. Then I'll add fallback handling at the token resolver, verify known tokens stay unchanged, and check the panel remains readable when aliases are missing."

## Odin note

Synthetic design-system sample. Check the official Writer Guidelines before recording.
