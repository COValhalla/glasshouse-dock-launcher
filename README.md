# Glasshouse Dock Launcher

An Apple TV-style Home screen for rooted LG webOS TVs, as a [Glasshouse](https://github.com/rorygallagher2024/glasshouse) **custom launcher**. It shows one row of big app tiles over a painting or a picture, with a clock and the weather, and is driven by the remote.

It is a rebuild of [Glasshouse Dock](https://github.com/SikeXML/glasshouse-dock) by SikeXML, with the same look and settings. The difference is how it runs: the original dock edits Glasshouse's own files, while this one is a plain web page that Glasshouse loads in LG Home's place through its launcher support. Nothing in Glasshouse is changed.

## Why a launcher

- **Survives Glasshouse updates.** The original dock patches Glasshouse's Home page, request handler, `home.js` and boot script, and re-applies those patches at every restart. A Glasshouse update replaces those files, so the dock stops loading until the next restart, and a change in their shape can stop it for good. A launcher uses Glasshouse's launcher API, which is meant to stay the same across releases.
- **Lighter on the TV.**
  - The 27 paintings come at 1920 × 1080 instead of 3840 × 2160, a quarter of the pixels to decode.
  - The dock draws at once from its last start, then fetches settings and apps in parallel and fades the picture in once it is decoded.
  - While an app is in front it stops completely: no timers, no requests.
- **Safe to try.** If the page stops responding, Glasshouse puts LG's Home back by itself. Choosing Glasshouse Home or LG Home in the dashboard undoes it in one click.

## Features

- **Dock:** up to 8 apps or HDMI inputs, in any order.
- **Styles:** colour tiles (each tile takes its app's colour, or one you pick), glass, liquid glass, or icons only. Small, medium or large; at the bottom or in the middle; frosted bar on or off; names always, on focus or never.
- **Background:** 27 public-domain paintings (one, or a new one every 10, 30 or 60 minutes, with an optional caption), Glasshouse's own backgrounds including your uploaded pictures, a colour or a gradient, darkened as much as you like.
- **Clock:** 12 or 24 hour, with date, seconds and a greeting.
- **Weather:** from [Open-Meteo](https://open-meteo.com), free, with no account or key.
- **Getting around:** Down for Settings, All apps and LG Home; Back for recent apps. The Magic Remote's pointer works too.
- **Settings:** on the TV (Down, then Settings) or on a phone at `http://<tv-ip>:8080/home/launcher/settings.html`, which the TV also offers as a QR code. Changes show on the TV within a few seconds.
- **Looks like Glasshouse:** both settings pages follow Glasshouse's own design. On the TV they are laid out like its TV dashboard: sections along the top, rows of a setting and its value, and an explainer on the right. On a phone they look like its web dashboard, including its light theme. They use the fonts Glasshouse serves from the TV.

## Requirements

- An LG webOS TV rooted with the [Homebrew Channel](https://github.com/webosbrew/webos-homebrew-channel)
- [Glasshouse](https://github.com/rorygallagher2024/glasshouse) with custom launcher support (`window.Glasshouse` version 2: Glasshouse 0.148.0 or later)
- Tested on an LG OLED B4 (webOS 10.3.2) with Glasshouse 0.165.1

## Install

1. Download `glasshouse-dock-launcher.zip` from [Releases](../../releases), or build it yourself with `./build.sh`.
2. In the Glasshouse dashboard (`http://<tv-ip>:8080/`), go to **Apps** and switch on **Install app from a URL or file**. Uploading a launcher needs this switch, unless you have set a token.
3. Go to **Home**, then **Choose your launcher**, then **Custom**, then **Upload a launcher**, and choose the zip.
4. Press Home on the remote.
5. Switch **Install app from a URL or file** off again if you don't otherwise need it.

**Without the dashboard switch:** Glasshouse also accepts an upload made from the TV itself. Over SSH from a computer:

```sh
ssh root@<tv-ip> 'curl -s -X POST -H "Content-Type: application/octet-stream" --data-binary @- "http://127.0.0.1:8080/api/home/launcher/upload?name=glasshouse-dock-launcher.zip"' < glasshouse-dock-launcher.zip
ssh root@<tv-ip> 'curl -s -X POST -H "Content-Type: application/json" -d "{\"choose\":\"own\"}" http://127.0.0.1:8080/api/home/launcher'
```

**To undo:** choose **Glasshouse Home** or **LG Home** under **Choose your launcher**. The launcher stays uploaded for later, and **Remove** deletes it.

### Coming from Glasshouse Dock

Your dock settings carry over. The first time the launcher runs, it reads them from the old dock's settings route while that dock is still hooked into Glasshouse. If a Glasshouse update has already unhooked it, pack a copy into the zip instead:

```sh
ssh root@<tv-ip> 'cat /var/lib/tvweb/dock/config.json' > seed.json
./build.sh
```

`build.sh` adds `seed.json` to the zip when it is there. It holds your weather location, so it is git-ignored.

Once the launcher works, remove the old dock so it stops patching Glasshouse at every restart. Its settings stay in `/var/lib/tvweb/dock` unless you add `--purge`:

```sh
ssh root@<tv-ip> 'sh /var/lib/tvweb/dock/uninstall.sh'
```

Where the old dock's features went:

| Glasshouse Dock | Here |
|---|---|
| Uploading your own picture | Upload it to Glasshouse (Home, Background, Your own), then choose **Glasshouse** as the dock's picture. Glasshouse scales it to 1080p. |
| Start on Home at power-on | Glasshouse: Home tab, **Open Home at power-on** |
| Bring the dock back on a black screen | Glasshouse's own fallback, built into the launcher support |
| Clean up webOS | Glasshouse: Apps tab, **Apps kept ready in the background** and **Turn off background services** |

## Development

```
launcher/index.html        the dock: Glasshouse adds /assets/home-kit.js to it
launcher/settings-tv.html  settings on the TV, in a frame over the dock
launcher/settings.html     settings on a phone or computer
launcher/dock-data.js      settings defaults and checks, storage, the app list
launcher/gallery/          the paintings at 1080p, thumbnails, CREDITS.md
build.sh                   builds dist/glasshouse-dock-launcher.zip
dev/mock_server.py         a stand-in for Glasshouse, for a browser
```

The pages are ES5 with a feature check for flex `gap`, like the original dock.

**Try it in a browser** against a stand-in for Glasshouse:

```sh
python3 dev/mock_server.py --tv <tv-ip>
```

Open `http://localhost:8765/home/launcher/` at 1920 × 1080, or `/home/launcher/settings.html` at a phone's width. The stand-in reads the TV's app list, icons and `home-kit.js` with GET requests and never writes to the TV. App opens are printed in the terminal, and settings are kept in `dev/store.json`. Without `--tv` it uses a small built-in app list, and then needs `--kit` pointing at a Glasshouse checkout's `server/assets/home-kit.js`. To act as if an app were in front, open `http://localhost:8765/api/dev/cover?covered=1`, and `=0` to undo.

### Glasshouse routes used beyond the launcher API

These are routes the original dock already used. Glasshouse may change them between releases. If one moves, the feature it serves fails gracefully:

- `/api/home/recents`: recent apps on Back. If it moves, Back shows "Recent apps are not available".
- `/api/home/wallpaper`: the **Glasshouse** background. If it moves, a gradient is shown.
- `GET /api/home/store`: picks up settings changed on a phone while the dock is open, because the kit reads storage only once per page load. If it moves, the kit's copy is used.
- `/api/home/store` and `/api/home/catalogue`, from `settings.html` on a phone, which has no kit. These are the same routes the kit itself calls.
- `/assets/fonts/` (Outfit and Manrope) and `/assets/qr.js`, Glasshouse's own fonts and QR encoder, for the settings pages. If they move, the pages use a plain font and the TV page shows no QR code.
- `/api/caps`: the TV's address on the network, for the TV page's QR code. If it moves, no code is shown. Glasshouse's access key, which the same route gives, is never put in the code.

## Credits and licence

- Adapted from [Glasshouse Dock](https://github.com/SikeXML/glasshouse-dock) by SikeXML (MIT).
- Built for [Glasshouse](https://github.com/rorygallagher2024/glasshouse) by rorygallagher2024. The settings pages follow the look of Glasshouse's TV and web dashboards (MIT). Not part of or endorsed by Glasshouse or Glasshouse Dock.
- Weather by [Open-Meteo](https://open-meteo.com) (CC BY 4.0).
- The paintings are public-domain works; each one, with its source, is listed in [launcher/gallery/CREDITS.md](launcher/gallery/CREDITS.md).
- LG and webOS are trademarks of LG Electronics; app names and icons belong to their owners.

MIT licence, see [LICENSE](LICENSE).
