# Muhammed Musaddiq Portfolio — Blue Suit Edition

Personal portfolio for **Muhammed Musaddiq** — Software Engineer, **Co-Founder of X10 THINK**, and **IoT Engineering Student**.

## Updated on 2026-11-22

- Consolidated the entire interface into one **midnight black / electric-blue / cyan** theme.
- Removed the previous alternate colour option from CSS, the hidden controls, footer and command palette, plus its keyboard shortcut.
- Updated the interactive design lab to use blue/cyan-only presets and hue range.
- Updated the hero with the user-provided **transparent, black-suit portrait**. The original PNG is preserved (no face edits).
- Created an updated social-sharing image that matches the new portrait and blue styling.
- Kept the portfolio's original sections, project content, layout and features.

## Run locally

This is a static site; it does **not** need `npm install` or a build step.

Option A: Open `index.html` in a browser. Option B: run `python -m http.server 8000` from the project folder, then visit `http://localhost:8000`.

## Deploy on Vercel

1. Unzip this archive to your repository folder (or copy the changed files into your existing checkout).
2. Commit and push the updated files to the branch Vercel deploys.
3. Open your Vercel production deployment and hard-refresh to see the latest assets.
4. The social card is configured for `https://musa-portfolio-ten.vercel.app/`. If you change domains, update the two social image URLs in `index.html`.

## Files

- `index.html` — portfolio content and layout
- `style.css` — responsive midnight / blue interface
- `script.js` — preloader, tab interactions, skill universe, live lab, assistant, command menu and contact flow
- `assets/musaddiq-black-suit.png` — new transparent portrait
- `assets/og-musa-blue-suit.webp` — new social-sharing image

**Existing note:** the website references `assets/Muhammed_Musaddiq_CV.pdf`, but the source ZIP did not contain this PDF. The original JavaScript shows a friendly pending-message instead of downloading a non-existent CV. Add an actual PDF and update the handler if needed.
