# Exclude hidden fields from an event submission

## Task brief

A configuration driven event form keeps values when users switch between remote and onsite formats. The submission currently includes the hidden field as well. Build the payload from the same visibility rules used by the form, while retaining the draft values when the user switches back.

## Setup

Use Node.js 20 or later.

```sh
npm install
npm run dev
npm test
```

Switch the event format and preview the submission. Notice that the hidden field is still included.

## Work plan

1. Inspect the field configuration and reproduce the extra payload property.
2. Trace how visibility is determined and how the payload is built.
3. Use the visible field list when constructing the payload.
4. Check both formats and switch back to confirm the draft remains available.
5. Run the included tests.

## Completion checks

- Remote submissions contain the title, format, and dial in number.
- Onsite submissions contain the title, format, and room.
- Switching formats preserves entered values in the form.
- The focused tests pass.

## Narration script

“I’ll switch the event format and inspect the preview to reproduce the hidden field being submitted. I’ll trace the form’s visibility rules, use those rules to build the payload, and verify both formats while keeping the draft intact.”

All event data is synthetic. Adapt the narration to the work you actually perform and check the official Project Odin Writer Guidelines before recording or submitting.
