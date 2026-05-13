# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A content repo of Korean-language single-file HTML decks/pages — produced by the `ppt-creator` and `page-creator` skills — plus a small Node script that converts them to PDF.

There is no application code, no test suite, no linter. Each `.html` is self-contained (inline CSS + JS, no build step). The shared design system (CSS variables `--canvas`, `--bg`, `--accent: #FF5500`, etc., 900×506 page sizing) lives inside each HTML file because the skills embed it on generation — do not extract it into a shared stylesheet.

## HTML → PDF conversion

```bash
node to-pdf.js <filename>.html
```

This is the only build/run command in the repo. `to-pdf.js` (Puppeteer + pdf-lib):

1. Loads the HTML in headless Chromium at 1200×800 @ 2× DPR.
2. Screenshots each `.page` element individually (PNG).
3. Embeds each screenshot into an **A4 landscape** PDF page (841.89 × 595.28 pt) on a black background, scaled to fit while preserving aspect ratio (letterbox).

Implications for editing HTML:
- Every visible slide/page must be a top-level `.page` element. The conversion enumerates `document.querySelectorAll('.page')` — anything outside that selector won't appear in the PDF.
- Animations or scroll-triggered reveals will be captured mid-state. The author has a standing rule against fade-in/reveal animations in `page-creator` output for exactly this reason — keep pages statically rendered.
- Pages are screenshotted at their natural size, then letterboxed into A4. A page taller than 16:9 will get larger top/bottom black bars in the PDF.

## ppt-creator vs page-creator output

Both skills produce single-file HTML using the same dark theme + `#FF5500` accent, and both work with `to-pdf.js`. The structural difference matters when editing:

- **ppt-creator**: full-viewport slideshow (`100vw × 100vh` per slide), click/keyboard navigation, step-builds. Slides are siblings switched via JS.
- **page-creator**: fixed-size pages (900px wide, 16:9) stacked vertically on a `#0a0a0a` canvas, read by scrolling. No navigation chrome.

When a user asks to modify an existing file, check which pattern it follows before applying changes — the layout primitives differ.
