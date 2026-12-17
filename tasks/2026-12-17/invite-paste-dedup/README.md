# Parse and deduplicate pasted invite addresses

## Task brief
The invite flow accepts email addresses pasted from spreadsheets and chats, but its parser only splits commas. It leaves newline or semicolon groups intact and can add duplicate addresses with different casing. Normalize separators, trim values, lowercase addresses, and deduplicate before creating invite chips.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Paste a mixed list of addresses into the field and add invitees.

## Work plan and completion checks
1. Reproduce a pasted newline-separated list becoming one invalid invite.
2. Split on commas, semicolons, and line breaks.
3. Trim whitespace, normalize case, and deduplicate case-insensitively.
4. Confirm blank entries do not create chips.
5. Run tests and verify the invite count reflects unique addresses.

Done when common pasted formats become one normalized chip per unique email address.

## Narration script
“I’ll paste a list copied from a spreadsheet and reproduce it becoming a single invalid entry. I’ll update the parser to support the common separators, normalize casing and spacing, and verify duplicate addresses create one invite chip.”

Synthetic addresses only. Check the official Project Odin Writer Guidelines before recording or submitting.
