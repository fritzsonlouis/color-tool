# Revision history

## 1.0 · December 23, 2026 · Live adjustments and readable feedback

[Previous source](https://github.com/fritzsonlouis/color-tool/tree/8f26d6092c45191127069aaea4bb5ceb4688c3e6) · [Commit history](https://github.com/fritzsonlouis/color-tool/commits/main/)

- **index.html and index.css** replace the click-only switch with radio controls, labeled inputs, keyboard navigation, side-by-side previews and a narrow-screen layout.
- **colors.js** checks the digits as well as the length, normalizes shorthand, rounds equal offsets symmetrically and calculates contrast before rounding the displayed value.
- **index.js** initializes both swatches, refreshes on paste and mode changes, and hides stale results when input becomes invalid.
- **package.json and serve.js** replace the old Webpack setup. Open the file directly or start the local server. The old watch command and compiled bundle are no longer needed.

### Verification

Four groups passed with `npm test`. The browser checks passed in Chromium at 1280 and 360 pixels, covering the initial contrast, both modes, errors, keyboard endpoints, black text, reset and horizontal overflow. The local server returned the app files and rejected a request for package.json.

### Where to resume

Run `npm test` and `python3 browser_check.py` before editing. For custom foreground colors, reuse normalize() and add a browser case where the foreground is invalid but the background is valid.

For the next revision, add a dated entry above this one with the behavior that changed, affected files, test command and result, and any open decision. Keep the earlier entries intact.
