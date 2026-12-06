# Reset avatar fallback when the profile changes

## Task brief
A team directory falls back to initials when an avatar image fails. After moving to another profile, the failed image state stays active, so the new avatar is never attempted. Tie the fallback state to the image source and preserve a useful initials label when there is no source.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Avatar image paths are intentionally unavailable. Click Next profile after the first fallback appears.

## Work plan and completion checks
1. Let the first avatar fail and confirm its initials appear.
2. Move to another profile and reproduce its fallback appearing without an image request.
3. Reset or key failure state by the current image source.
4. Keep missing-source and failed-source cases accessible.
5. Run tests and verify a changed source is retried.

Done when a failed image uses initials, while changing profiles attempts the new source and only falls back if that source fails too.

## Narration script
“I’ll let the first avatar fail, then switch to another profile and reproduce the stale fallback. I’ll trace how image failure is stored, scope it to the current source, and verify the new profile gets its own image attempt.”

Synthetic names and image paths only. Check the official Project Odin Writer Guidelines before recording or submitting.
