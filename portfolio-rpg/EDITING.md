# How to edit your portfolio

Almost everything you will ever change is in **game.js**, inside the `ROOMS` object at the top. Edit the text between quotes, save, and refresh.

## Common edits
| I want to... | Do this |
|---|---|
| Change a dialogue line | Find the line in `ROOMS` and edit the text inside the quotes |
| Add a line to an object | Add a comma and a new `"text"` inside that object's `[...]` list |
| Change LinkedIn | Edit `LINKEDIN` at the top of `game.js` (the text menu uses it too) |
| Add a link to a line | Use `L("Text shown", "https://...")`. Players press L to open it |
| Update the resume | Replace `resume.pdf` with your new file, keeping the same name |
| Move an object | Change its first two numbers (x, y). The room is 320 wide and 240 tall |
| Add a new object | Copy an existing `O(...)` line in that room, then change position, emoji, name and text |

Keep objects inside the room and not overlapping the way-back door (bottom centre).

## Careful with
- Quotes: use `\"` for a quote inside text, or switch that string to single quotes.
- Commas: every item in a list needs a comma after it, except the last.
- If the game turns blank after an edit, a red banner shows the error and line number.

## After editing
1. Open `index.html` locally to test (or run `python -m http.server`).
2. Change `?v=1` to `?v=2` on the `game.js` line in `index.html`. This makes visitors' browsers load the new version.
3. Upload the changed files to GitHub (see README).
