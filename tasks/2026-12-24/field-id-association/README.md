# Associate each form field with its own label and hint

## Task brief

Two instances of a reusable React field share input and hint IDs. Clicking a label can focus the wrong input, and assistive technology can read the wrong hint. Give each instance stable IDs and preserve the label and description associations.

## Setup

Use Node.js 20 or later.

```sh
npm install
npm run dev
npm test
```

Click each label in the demo and inspect the rendered field IDs.

## Work plan

1. Reproduce the label pointing at the first input.
2. Inspect the repeated component’s input and hint IDs.
3. Generate stable IDs for each field instance using React’s useId.
4. Connect each label and description to the corresponding element.
5. Run the included test and check both fields manually.

## Completion checks

- Each input and hint has a unique ID.
- Each label focuses its own input.
- Each input refers to its own hint.
- The focused test passes.

## Narration script

“I’ll click the second label and inspect the field markup. I’ll trace the repeated IDs, give each field its own stable associations, and verify both labels and hints.”

The form uses synthetic content. Adapt the narration to the work you perform and check the official Project Odin Writer Guidelines before recording or submitting.
