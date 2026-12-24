# Color & contrast

A lighter background can make a label harder to read. Open [index.html](index.html) in a browser after downloading this repository. Everything runs locally with no installation, build step or external fonts.

[Revision notes](CHANGELOG.md) · [Portfolio](https://github.com/fritzsonlouis) · [Related example · Python validation](https://github.com/fritzsonlouis/scenario-python)

## Try the default example

The starting color is `#336699`. Keep the sample text white and compare the two directions.

| Adjustment | Background | Contrast | Regular text |
| --- | --- | --- | --- |
| Original | `#336699` | 6.00:1 | Pass |
| Lighten by 20% | `#6699CC` | 3.00:1 | Below minimum |
| Darken by 20% | `#003366` | 12.61:1 | Pass |

Switch the text to black, paste a three-digit color or move the slider with the arrow keys. **Reset example** restores the starting state.

## How it works

[colors.js](colors.js) expands three-digit hex colors and rejects invalid characters. An adjustment of 20% adds or subtracts 51 from each RGB channel, stopping at 0 and 255. This is a channel offset, so a 20% change does not imply a 20% change in perceived brightness.

[index.js](index.js) refreshes both previews on every input. The labels compare the unrounded ratio against the [WCAG 2.2 AA minimum for regular text](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). This checks one solid color pair. It cannot assess the accessibility of a whole page.

## Verify locally

- With Node.js 18 or newer, run `npm test` for the calculations. `npm run build` checks syntax and `npm start` serves the page at http://127.0.0.1:8080.
- For optional browser checks, install Playwright with `python3 -m pip install playwright`, run `python3 -m playwright install chromium`, then `python3 browser_check.py`. Set `CHROMIUM_PATH` to use an existing Chromium executable.

Adapted from an earlier [Scrimba](https://scrimba.com/) exercise.
