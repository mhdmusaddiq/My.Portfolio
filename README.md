# Muhammed Musaddiq — Midnight Navy Portfolio

Static HTML/CSS/JavaScript redesign using the supplied reference, transparent black-suit portrait and November 2026 CV. No npm install or build step needed.

## Preview
Open index.html or run `python -m http.server 8000` and visit http://localhost:8000.

## Deploy
Copy the files into the existing Git repository, replacing matching files. Commit and push to the branch Vercel deploys. Remove unused old portrait/social assets if desired. Existing Vercel configuration is retained. The social card and canonical URLs use the current Vercel domain. The service worker clears legacy portfolio caches and does not cache new assets.

## Features
Light/dark mode, responsive navigation, animated hero, reduced-motion support, scroll reveals, project filtering, CV download, updated social share card, contact form that opens an email draft (no backend or stored submissions). Project and social URLs are retained from the original portfolio; verify access before deployment. Project visuals are decorative illustrations, not screenshots.

## Privacy before publishing
The CV is included exactly as supplied and contains contact information for the owner and professional references. Confirm permission to publish it or replace it with a public-safe version before deploying. The contact form uses the existing email address; no phone or reference contact details are repeated on the page.
