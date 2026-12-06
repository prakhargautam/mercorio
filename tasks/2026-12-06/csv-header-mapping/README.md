# Normalize CSV headers before column mapping

## Task brief
A team import preview recognizes known column aliases, but files saved with a UTF-8 BOM cause the first header to be treated as unknown. Normalize the header text before alias lookup while retaining case-insensitive matching, whitespace trimming, and manual mapping for unsupported columns.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

The sample CSV header includes a BOM and leading whitespace.

## Work plan and completion checks
1. Inspect the first detected column and reproduce its missing mapping.
2. Normalize a leading BOM and surrounding whitespace before alias matching.
3. Keep matching case-insensitive for known headers.
4. Preserve unknown columns so users can map them manually.
5. Run tests and verify the import action becomes available when all required fields are mapped.

Done when BOM-prefixed files map the first column correctly, known aliases map consistently, and unsupported names remain available for manual mapping.

## Narration script
“I’ll inspect the import preview and reproduce the first column failing to map. I’ll trace header normalization, strip the file’s BOM before matching aliases, and verify whitespace, case, and unknown-column behavior.”

Synthetic CSV rows only. Check the official Project Odin Writer Guidelines before recording or submitting.
