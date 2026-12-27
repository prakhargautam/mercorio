# Preserve decimal input while users edit an amount

## Task brief

The pricing field converts every keystroke to a number. This removes a trailing decimal point and turns an empty field into zero. Preserve valid editing drafts for nonnegative amounts with at most two decimal places. The field can still format a completed amount on blur.

## Setup

Use Node.js 20 or later.

```sh
npm install
npm run dev
npm test
```

Clear the amount and try typing 12.34.

## Work plan

1. Reproduce the lost decimal point and empty field.
2. Trace the controlled input and its draft update.
3. Preserve valid intermediate text and reject invalid changes.
4. Check formatting after leaving the field.
5. Run the focused tests.

## Completion checks

- Users can clear the field and type a decimal.
- Negative values, letters, and a third decimal digit are rejected.
- Leaving a completed field formats it to two decimal places.
- The focused tests pass.

## Narration script

“I’ll clear the amount and type a decimal to reproduce the input problem. I’ll separate the editable text from numeric formatting, then check valid and invalid drafts.”

The pricing data is synthetic. Adapt the narration to your work and check the official Project Odin Writer Guidelines before recording or submitting.
