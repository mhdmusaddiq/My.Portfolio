# Publish the Updated Portfolio to GitHub + Vercel

Target repository: https://github.com/mhdmusaddiq/My.Portfolio
Default branch: `main` (verified in repository metadata on 28 Nov 2026).

## If you already have a local clone

1. Extract the ZIP.
2. Open PowerShell or Git Bash in your existing local `My.Portfolio` folder.
3. Run:

```bash
git status
git checkout main
git pull origin main
```

4. Copy ALL extracted website files and the `assets/` folder into that `My.Portfolio` folder, replacing the matching website files. **Do not copy the ZIP itself. Do not delete `.git/`.**
5. Review and publish:

```bash
git status
git add -A
git commit -m "Update portfolio details and add WhatsApp contact"
git push origin main
```

## If you do NOT have a local clone

```bash
git clone https://github.com/mhdmusaddiq/My.Portfolio.git
cd My.Portfolio
```

Then copy the extracted files into that folder, and run the commands in step 5.

## Preview before pushing

Double-click `index.html` in the extracted ZIP folder, or run `python -m http.server 8000` in that folder and visit http://localhost:8000.

## Deployment

If Vercel is linked to this repo and set to deploy `main`, pushing `main` triggers deployment. If no automatic deployment is connected, import/update the project in Vercel.

## Safety

- Back up or commit uncommitted work before copying files.
- Confirm your repository's deployment branch is main before pushing.
- The included CV contains professional references and personal contact information. Review that PDF before publishing it publicly.
