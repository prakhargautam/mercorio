# Use stable query keys for equivalent filters

## Task brief
The API client builds cache keys by stringifying filter objects directly. Equivalent filter sets created in a different property order produce different keys, causing duplicate cache entries and unnecessary requests. Create a deterministic key while keeping genuinely different filters separate.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Click Rebuild filters in other order and compare the cache key.

## Work plan and completion checks
1. Compare the key for the two equivalent filter objects.
2. Reproduce a cache miss caused only by property order.
3. Canonicalize filter keys before generating the query key.
4. Verify different filter values still produce different keys.
5. Run tests and confirm equivalent filter objects reuse a cache identity.

Done when filter order does not alter the cache key and changed filter values still trigger a distinct request.

## Narration script
“I’ll compare the cache key before and after rebuilding the same filters in a different property order. I’ll trace the key generation, make its serialization deterministic, then test both equivalent filters and a genuinely changed filter.”

Synthetic filter values only. Check the official Project Odin Writer Guidelines before recording or submitting.
