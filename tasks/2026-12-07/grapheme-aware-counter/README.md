# Count user-perceived characters in a message limit

## Task brief
The update composer counts JavaScript string length, which measures UTF-16 code units. Emoji and combining marks can therefore consume multiple units even when users see one character. Count grapheme clusters so the visible counter and posting limit match user expectations.

## Setup
Requires Node.js 20+ with Intl.Segmenter support.

```sh
npm install
npm run dev
npm test
```

Try a family emoji or a letter with a combining accent in the message field.

## Work plan and completion checks
1. Enter emoji and combining characters and compare the counter with visible characters.
2. Replace code-unit length with grapheme segmentation.
3. Keep the live counter and disabled submit state based on the same count.
4. Verify ordinary text still counts one character per letter.
5. Run tests and confirm a family emoji counts as one.

Done when the 40-character limit follows user-perceived characters for emoji, combining marks, and plain text.

## Narration script
“I’ll enter a family emoji and a combining accent to show the counter disagreeing with what I see. I’ll trace the string-length calculation, switch to grapheme counting, and verify both Unicode examples and ordinary text.”

Synthetic update content only. Check the official Project Odin Writer Guidelines before recording or submitting.
