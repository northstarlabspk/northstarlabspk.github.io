# Northstar Labs

Static landing page for Northstar Labs, hosted on GitHub Pages at the domain in `CNAME`. No build step or package installation is required.

## Preview locally

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173.

## Files

- `index.html`: page content, product illustrations, metadata, and links.
- `styles.css`: brand colors, responsive layouts, and interaction styles.
- `script.js`: accessible mobile navigation and copyright year.
- `assets/`: supplied Northstar SVG wordmarks and PNG monograms.

Typography uses Space Grotesk from Google Fonts with a sans-serif fallback. The layout follows the supplied Reference.jpg: centered navigation and hero, four-pill rows, split feature, tall gray service cards, dark product section, capsule artwork, and large footer. Northstar’s navy and cyan replace the reference’s black and purple. Product graphics are CSS and inline SVG compositions. The transparent monogram SVG is extracted from the supplied wordmark.

The flyerfly CTA currently opens an email inquiry because its public URL has not been confirmed. Update `#flyerfly-link` in `index.html` when the destination is available. Knect links to https://knect.cc.

## Verification

Checked in a browser at 1280, 820, 390, and 320px viewport widths. Verified no horizontal page overflow, valid internal anchor targets, loaded brand images, no browser console errors, and mobile menu open/close behavior. JavaScript syntax checked with `node --check script.js`.
