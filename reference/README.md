# Ganesh Bakkera — Portfolio

A responsive, accessible personal portfolio built with plain HTML, CSS, and JavaScript. Content is based on the public `learnerforge` GitHub profile and linked repositories.

## Preview

Serve the project root on port 3000:

```sh
python3 -m http.server 3000 --bind 0.0.0.0
```

## Static build

Run `sh build.sh` to create a self-contained static site in `dist/`, including the favicon and root route manifest.

## Files

- `index.html` — semantic single-page portfolio and metadata
- `styles.css` — responsive visual system, project illustrations, motion/accessibility rules
- `script.js` — mobile navigation and progressive reveal behavior
- `build.sh` — dependency-free static output build
- `public/manus-routes.json` — page route manifest
- `public/favicon.svg` — GB monogram favicon
