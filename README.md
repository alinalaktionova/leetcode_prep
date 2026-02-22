# DSA / LeetCode prep (JavaScript)

This folder is set up for fast DSA interview practice in **JavaScript (Node.js)**.

## Quick start

```bash
npm install
```

Create a new problem scaffold:

```bash
npm run new -- 1 two-sum
```

Run tests:

```bash
npm test
```

Run a solution by piping JSON input (array = arguments):

```bash
echo '[[2,7,11,15],9]' | npm run run -- 0001-two-sum
```

## Conventions

- Each problem lives in `problems/<id>-<slug>/`.
- `solution.js` exports a default function `solve(...args)`.
- `solution.test.js` imports `solve` and asserts expected outputs.

