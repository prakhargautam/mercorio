# Map server validation errors to form fields

## Task brief
The contact form receives field errors from an API using snake_case names, while the React form uses camelCase keys. The current direct cast leaves phone errors unattached to the field and drops unknown server errors. Normalize known keys and keep unrecognized messages visible in a summary.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

Submit the form to see synthetic API validation messages.

## Work plan and completion checks
1. Reproduce the phone error failing to render beside the Phone number field.
2. Map API keys to the form’s field names explicitly.
3. Preserve known field messages and place unknown errors in a summary.
4. Ensure aria-invalid and descriptions match the visible field errors.
5. Run tests and verify each server message remains visible.

Done when known errors attach to the right inputs and unknown errors are not lost.

## Narration script
“I’ll submit the contact form and trace why the API’s phone error does not appear beside its field. I’ll map server keys to the form model, preserve unknown errors in a summary, then check the visible messages and their accessible descriptions.”

Synthetic API responses only. Check the official Project Odin Writer Guidelines before recording or submitting.
