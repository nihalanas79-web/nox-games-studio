# NOX GAMES website

The official site of NOX GAMES, live at **https://nihalanas79-web.github.io/nox-games-studio/**

- `index.html` is the website.
- `trailer.mp4` is the Project Psyche trailer.
- `game/` is the playable web build of Project Psyche (exported from Godot 4.8, Web preset).
- `img/` holds the screenshots, logo and cover pictures.
- `games.json` lists the uploaded games; `studio.html` is the upload page and `play.html` plays them.

## Add games (upload page)

Open **https://nihalanas79-web.github.io/nox-games-studio/studio.html** (also linked as "Studio upload" in the site footer).

1. The first time, make a GitHub key: a fine-grained personal access token for the
   `nox-games-studio` repo only, with **Contents: Read and write**. The page shows the steps.
   The key is kept only on that device.
2. Fill in the title, genre, status, description and cover picture.
3. Choose how players get it:
   - **Playable on the site:** upload the Godot Web export as a .zip (or pick the exported files or folder).
     Any HTML5 game with an .html page works. Each file must be under 95 MB.
   - **Link only:** an https link such as an itch.io or Play Store page.
   - **Coming soon:** no game yet.
4. Press **Upload game**. It appears in the NOX library in about a minute, with its own play page.

Uploaded games live in `games/<game-id>/`, and the list is `games.json`. Remove a game from the
same page; that deletes its files too.

## Update Project Psyche

Export the Web preset from Godot, then replace the files in `game/` with the new
`index.html`, `index.js`, `index.wasm`, `index.pck` and the other exported files.

## Old site

The previous NOX GAMES site is kept in the `old-site` folder.
