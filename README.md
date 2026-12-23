# Omiee's Games

A responsive, static browser arcade with four playable games:
- Neon Snake (keyboard controls and mobile swipe)
- Memory Match
- Two-player local Tic-Tac-Toe
- Rock Paper Scissors against a random computer choice

## Run locally
1. Extract the ZIP file.
2. Open the `omiees-games` folder.
3. Open `index.html` in a modern browser.

For a local web server (recommended), open a terminal in this folder and run:
- Python: `python -m http.server 8000`
- Then visit `http://localhost:8000`

No build tools, package installs, API keys, accounts, or demo credentials are required.

## Publish online
Upload the complete folder contents to any static hosting provider (for example, GitHub Pages, Netlify, or Cloudflare Pages). Set the publish/root directory to the folder containing `index.html`.

## Notes
- This is a frontend-only arcade, not a multiplayer server or account platform.
- Best scores are stored in the visitor's browser using `localStorage`; they do not sync between devices.
- Google Fonts are optional; the site uses fallback fonts if unavailable.
- For a custom domain, configure it with your hosting provider.
