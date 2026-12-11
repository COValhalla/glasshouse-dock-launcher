# Developing Mantel

```
launcher/index.html        the dock: Glasshouse adds /assets/home-kit.js to it;
                           ?preview=1 is the phone settings' live preview
launcher/settings-tv.html  settings on the TV, in a frame over the dock, which shrinks beside them
                           (loaded ahead, hidden, and handed the dock's settings and apps when opened)
launcher/settings.html     settings on a phone or computer
launcher/dock-data.js      the Looks, the collections, settings defaults and checks, storage, the app list
launcher/gallery/          the pictures at 1080p, thumbnails, gallery.json, CREDITS.md
build.sh                   builds dist/mantel.zip
dev/mock_server.py         a stand-in for Glasshouse, for a browser
dev/demo/store.json        the settings behind the screenshots in docs/images/
```

The pages are ES5 with a feature check for flex `gap`, so they run in the TV's own browser. `build.sh` also packs a `seed.json` from beside it, if there is one: the settings Mantel starts with on a TV that has none saved. `NO_SEED=1 ./build.sh` leaves it out, as a public release must.

## Add or change a Look

Edit `LOOKS` in `dock-data.js`. A Look's `set` may only hold settings that decide how the Home screen looks; apps, tile colours, icons, the weather and the clock's on/off and 12/24 stay the owner's. Each names a collection in `wallpaper.collection`. `settings.html` draws its card from the same values.

## Add a picture

Add it as a 1920 × 1080 JPEG in `launcher/gallery/`, a 320 × 180 copy of it in `thumbs/`, an entry in `gallery.json` with its `collection`, and a line in `CREDITS.md` with its source and licence. A new collection also needs an entry in `COLLECTIONS` in `dock-data.js`. Glasshouse refuses a launcher zip over 50 MB.

## Try it in a browser

Run it against a stand-in for Glasshouse:

```sh
python3 dev/mock_server.py --tv <tv-ip>
```

Open `http://localhost:8765/home/launcher/` at 1920 × 1080, or `/home/launcher/settings.html` at a phone's width. The stand-in reads the TV's app list, icons and `home-kit.js` with GET requests and never writes to the TV. App opens are printed in the terminal, and settings are kept in `dev/store.json`. Without `--tv` it uses a small built-in app list, and then needs `--kit` pointing at a Glasshouse checkout's `server/assets/home-kit.js`. To act as if an app were in front, open `http://localhost:8765/api/dev/cover?covered=1`, and `=0` to undo.

For screenshots, `--store dev/demo/store.json` uses the demo's settings instead of yours, `--only` keeps just the listed apps and inputs, so nothing else installed on the TV shows, and `--wallpaper <file.jpg>` stands in for Glasshouse's background when the TV has none uploaded.

## Glasshouse routes used beyond the launcher API

Glasshouse may change these between releases. If one moves, the feature it serves fails gracefully:

- `/api/home/recents`: recent apps on Back. If it moves, Back shows "Recent apps are not available".
- `/api/home/wallpaper`: the **Glasshouse** background and the Glass Look. If it moves, a gradient is shown.
- `GET /api/home/store`: picks up settings changed on a phone while the dock is open, because the kit reads storage only once per page load. If it moves, the kit's copy is used.
- `/api/home/store` and `/api/home/catalogue`, from `settings.html` on a phone, which has no kit. These are the same routes the kit itself calls.
- `/assets/fonts/` (Outfit and Manrope) and `/assets/qr.js`, Glasshouse's own fonts and QR encoder, for the settings pages. If they move, the pages use a plain font and the TV page shows no QR code.
- `/api/caps`: the TV's address on the network, for the TV page's QR codes, and Glasshouse's version, for a report. If it moves, no code is shown and the report leaves Glasshouse's version out. Glasshouse's access key, which the same route gives, is never read.
- `/api/stats`, from the TV page: the TV's model and webOS version for a report, only when the TV's browser does not give them (`webOSSystem` or `PalmSystem`, `deviceInfo`). Glasshouse answers a page on the TV itself without its access key. If it moves, the report leaves them out.

## Report a problem

The TV page's **More**, **Report a problem** finds the TV's model, webOS version and Glasshouse's version, and how the dock ran on this page load (time to ready, frame rate while moving along it, the last script error), and saves them under the storage key `report`. Its code opens `settings.html#report` on a phone, which builds the link to the GitHub issue form from them: Glasshouse's QR encoder holds 78 characters, too few for a filled-in form. The person sends it from their own account. `reportUrl` in `dock-data.js` decides what goes in; never the weather's place, an address or a key. The field names are the `id`s in `.github/ISSUE_TEMPLATE/`.
