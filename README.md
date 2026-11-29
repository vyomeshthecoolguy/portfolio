# Vyomesh's Tiny Portfolio RPG

A small top-down pixel RPG portfolio built with Phaser 3 (loaded from a CDN, no build step).

## Files
- `index.html`: page shell, dialogue box, fallback menu, touch controls
- `style.css`: layout and pixel-font styling
- `game.js`: all content (top of file) and game logic (bottom)
- `phaser.min.js`: the game engine (do not edit)
- `EDITING.md`: how to change text, links and objects
- `resume.pdf`: your resume, linked from the Express desk and the Resume bench

## Controls
WASD / arrows to move, ENTER to interact or advance dialogue, L to open a link shown in dialogue, M for the plain-text menu, ESC to close it. Touch devices get an on-screen pad.

## Run locally
Opening `index.html` directly works in most browsers. If not, serve the folder:

    cd portfolio-rpg
    python -m http.server 8000

Then visit http://localhost:8000

## Edit content
Everything is in the `ROOMS` object at the top of `game.js`. Replace `LINKEDIN` with your real profile URL.

## Deploy to GitHub Pages
1. Create a repo (for example `portfolio`) and push this folder's contents to the `main` branch, with `index.html` at the repo root.
2. In the repo go to Settings > Pages.
3. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, then Save.
4. After a minute your site is live at `https://<username>.github.io/<repo>/`.
