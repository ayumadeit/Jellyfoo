# Contributing to jellyfoo

Thanks for wanting to make **jellyfoo** even squishier!

## Local Development

No build step is required. Serve the root directory with any static file server:

```bash
npx serve .
# or
python -m http.server 8080
```

## Guidelines

- Keep runtime dependencies at zero (vanilla HTML/CSS/JS + Three.js CDN).
- Test JavaScript changes with `npm test` (runs `node -c` on all JS files).
- Keep commits small, focused, and formatted with 2-space indentation.

## Reporting Bugs

Please use the bug report template when opening an issue.

## Pull Requests

Please open a PR against `main` with a clear description of your change.
