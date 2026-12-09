# Stage 4: AI log

## Tools
- Gemini Argon 4.0

## Key requests

### 1. Converting the stage 1 card markup to JSX
- Asked: Convert this HTML card from my stage 1 `index.html` to JSX, keeping the same structure and classes.
- Got: The same markup with `class` changed to `className`, `for` to `htmlFor`, self-closing `<img />` and `<input />`, and the `checked` attribute written as `checked={...}`.
- Used: The converted markup as the starting point of `SatelitCard.jsx`. Splitting it into `SatelitList` and `SatelitCard`, the props, `map` with `key={satelit.id}` and the empty list message I did myself.
- Changed or rejected: The answer kept the hardcoded text from the HTML; I replaced every value with fields from the `satelit` prop.

## What I verified
- F12 > Console: no warnings about attributes (`class`, `for`) and no "unique key" warning.
- The cards look the same as in stage 1, so the classes were kept.
- Setting the array to `[]` shows the empty list message.
- `npm run build` passes.

## What I learned / what did not work
I learned that JSX uses the DOM property names (`className`, `htmlFor`) and that every tag must be closed.