# Glasshouse Dock Launcher

**A calm, Apple TV-style Home screen for rooted LG TVs.** One row of big tiles over a masterpiece, with the clock and the weather, driven by the remote. It runs as a [Glasshouse](https://github.com/rorygallagher2024/glasshouse) custom launcher, so it changes nothing on the TV and is one click to undo.

[![Latest release](https://img.shields.io/github/v/release/jubilant-slips/glasshouse-dock-launcher?label=release&color=white)](../../releases/latest)
[![MIT licence](https://img.shields.io/badge/licence-MIT-white)](LICENSE)
[![Needs Glasshouse 0.148+](https://img.shields.io/badge/Glasshouse-0.148%2B-white)](https://github.com/rorygallagher2024/glasshouse)

![Glasshouse Dock on an LG TV: four app tiles along the bottom over Hokusai's Great Wave, with the time, date and weather in the top right](docs/images/hero.jpg)

**[Download the latest release](../../releases/latest)** · [Install it in two minutes](#install) · [See every look](#four-looks)

## Why you'll like it

- **Calm by default.** 27 public-domain paintings, from Van Gogh to Hokusai, one at a time or a new one every half hour. No ads, no rows of recommendations, nothing autoplaying.
- **Quick.** The dock draws straight away from its last start and fades the picture in once it is ready. The paintings are 1080p, so the TV has a quarter of the pixels of 4K to decode. While an app is open, the dock stops completely.
- **Five ready-made Looks.** Gallery, Frame, Clock, Glass and Big & simple, each a whole design in one press. Change any part of one afterwards, or put it back as it came.
- **Yours.** Up to eight apps or HDMI inputs in any order, four styles, three sizes, your own icons and tile colours, a clock, the date, a greeting and the weather. Hold OK on a tile to move it or take it out.
- **Quiet when you're not using it.** Leave the Home screen alone and the dock steps aside, the picture dims and the clock drifts a little, so nothing burns into an OLED.
- **Safe to try.** Nothing in webOS or Glasshouse is changed. If the dock ever stops answering, Glasshouse puts LG's Home back by itself, and choosing LG Home in Glasshouse's dashboard undoes it in one click.
- **At home in Glasshouse.** Its settings follow Glasshouse's own design, on the TV with the remote or on your phone.

## Five Looks, four tile styles

A **Look** sets the tiles, the background, where the clock sits and quiet mode in one go. Your apps, their colours and icons, the weather and the clock's hours stay as they are.

| Look | What it is |
|---|---|
| **Gallery** | The Apple TV feel: a new painting every half hour, colour tiles along the bottom, the clock in the corner. |
| **Frame** | A picture frame. Small glass icons and a small clock; after a minute the dock steps aside and leaves the painting bright, with its title, until you press a button. |
| **Clock** | A big clock, the date and a greeting in the middle of a dark gradient, with plain icons below. Calm at night, kind to OLED. |
| **Glass** | Floating monochrome icons in the middle, over Glasshouse's background for the time of day. |
| **Big & simple** | Large colour tiles with their names, on plain navy with a large clock. For guests and across the room. |


Colour tiles take each app's colour, or one you pick. Glass and liquid glass let the painting through. Icons only keeps it minimal.

![The same dock in four styles: colour tiles, glass, liquid glass and icons only](docs/images/styles.jpg)

## Pick your backdrop

A painting, Glasshouse's own background for the time of day (including pictures you upload to Glasshouse), a plain colour or a gradient, dimmed as much as you like.

![Four backgrounds: a painting, a painting with the dock in the middle, a plain colour and a gradient](docs/images/backgrounds.jpg)

## Settings on the TV, or on your phone

On the TV, press Down on the dock, then Settings. There are four tabs: **Look** (the five Looks, three quick changes, and **Customise** for every detail), **Dock** (your apps), **Clock & weather**, and **More** (Glasshouse, and a QR code that opens the same settings on your phone, laid out like Glasshouse's web dashboard). Every setting is a row you change with the remote, and the panel on the right says what it does. If you change a Look, **Put back** returns it to how it came. Changes show on the TV within a few seconds.

![Dock settings on the TV, in the layout of Glasshouse's TV dashboard](docs/images/settings-tv.jpg)

![Dock settings on a phone, in the look of Glasshouse's web dashboard](docs/images/settings-phone.jpg)

## Install

You need an LG webOS TV rooted with the [Homebrew Channel](https://github.com/webosbrew/webos-homebrew-channel), and [Glasshouse](https://github.com/rorygallagher2024/glasshouse) 0.148.0 or later. New to both? Glasshouse's [install guide](https://rorygallagher2024.github.io/glasshouse/install/) covers them.

1. Download `glasshouse-dock-launcher.zip` from the [latest release](../../releases/latest).
2. Open the Glasshouse dashboard in a browser (`http://<tv-ip>:8080/`). On the **Apps** tab, switch on **Install app from a URL or file**.
3. On the **Home** tab, choose **Choose your launcher**, then **Custom**, then **Upload a launcher**, and pick the zip.
4. Press Home on the remote.
5. Switch **Install app from a URL or file** off again if you don't otherwise need it.

To update, upload a newer zip the same way. Your settings stay.

**To undo:** choose **Glasshouse Home** or **LG Home** under **Choose your launcher**. The dock stays uploaded for later, and **Remove** deletes it.

<details>
<summary>Installing over SSH instead</summary>

Glasshouse also accepts an upload made from the TV itself, without the dashboard switch:

```sh
ssh root@<tv-ip> 'curl -s -X POST -H "Content-Type: application/octet-stream" --data-binary @- "http://127.0.0.1:8080/api/home/launcher/upload?name=glasshouse-dock-launcher.zip"' < glasshouse-dock-launcher.zip
ssh root@<tv-ip> 'curl -s -X POST -H "Content-Type: application/json" -d "{\"choose\":\"own\"}" http://127.0.0.1:8080/api/home/launcher'
```

</details>

## Questions

**Is it safe?** It is a web page that Glasshouse shows in LG Home's place. It doesn't touch webOS, LG's apps or Glasshouse's own files. If it stops answering, Glasshouse puts LG's Home back by itself.

**Will it slow my TV down?** It is built to be light: 1080p pictures, settings and apps fetched at the same time, and no timers or requests while an app is open. If your TV is short of memory, Glasshouse's Apps tab can also stop apps LG keeps loaded in the background.

**Does it need the internet?** Only for the weather, which comes from [Open-Meteo](https://open-meteo.com) for free, with no account. Only the city's position is sent. The paintings are in the zip.

**Which TVs does it work on?** Any TV where Glasshouse's custom launchers work. It is tested on an LG OLED B4 (webOS 10.3.2) with Glasshouse 0.165.1. If you try it on another model, please say how it went in [an issue](../../issues).

**How do I get around?** Left and Right move along the dock, and wrap round at the ends; OK opens an app. Hold OK on a tile to move it or take it out, or on an app in All apps to add it to the dock. Down shows Settings and All apps. Back shows your recent apps. The Magic Remote's pointer works too.

**Where did LG Home go?** Hold the remote's Home button: Glasshouse opens LG's own Home on a long press. A short press always comes back to the dock.

<details>
<summary>Coming from the original Glasshouse Dock</summary>

This is a rebuild of [Glasshouse Dock](https://github.com/SikeXML/glasshouse-dock) by SikeXML, with the same look and settings. The original edits Glasshouse's own files and re-applies its changes at every restart, so a Glasshouse update can stop it loading. This one uses Glasshouse's launcher support, which is meant to stay the same across releases.

Your dock settings carry over. The first time it runs, it reads them from the old dock while that dock is still hooked into Glasshouse. If a Glasshouse update has already unhooked it, pack a copy into the zip instead:

```sh
ssh root@<tv-ip> 'cat /var/lib/tvweb/dock/config.json' > seed.json
./build.sh
```

`build.sh` adds `seed.json` to the zip when it is there. It holds your weather location, so it is git-ignored.

Once the new dock works, remove the old one so it stops patching Glasshouse at every restart. Its settings stay in `/var/lib/tvweb/dock` unless you add `--purge`:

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

</details>

## Everything it does

- **Dock:** up to 8 apps or HDMI inputs, in any order, with your own icons and tile colours. Inputs with nothing connected are dimmed. Hold OK on a tile to move it or take it out.
- **Styles:** colour tiles, glass, liquid glass or icons only. Small, medium or large; at the bottom or in the middle; frosted bar on or off; names always, when selected or never; a highlight colour of your choice.
- **Background:** 27 public-domain paintings (one, or a new one every 10, 30 or 60 minutes, with an optional caption), Glasshouse's own backgrounds including your uploaded pictures, a colour or a gradient, darkened as much as you like.
- **Clock:** 12 or 24 hour, in five places and four sizes, with the date, seconds and a greeting.
- **Weather:** today's high and low for a city you choose, in °C or °F.
- **Quiet mode** (off until you switch it on): after 2, 5, 10 or 30 minutes with no button pressed on the Home screen, the dock hides, the picture dims, and the clock and date move a few pixels each minute. The first press only wakes it.
- **Getting around:** Left and Right wrap round; Down for Settings and All apps; Back for recent apps; hold OK for a tile's or app's menu; a long press of Home for LG Home; the Magic Remote's pointer.
- **Settings:** on the TV with the remote, or on a phone at `http://<tv-ip>:8080/home/launcher/settings.html`, both in Glasshouse's own design, including its light theme on the phone. On the TV: Look (with Customise), Dock, Clock & weather and More. On the phone: Look, with a drawing of each Look, then Dock, Background, Clock & weather, Quiet, Glasshouse and About. The phone can save your settings to a file and load them again, for a backup or a second TV.

## Development

```
launcher/index.html        the dock: Glasshouse adds /assets/home-kit.js to it
launcher/settings-tv.html  settings on the TV, in a frame over the dock
launcher/settings.html     settings on a phone or computer
launcher/dock-data.js      settings defaults and checks, storage, the app list
launcher/gallery/          the paintings at 1080p, thumbnails, CREDITS.md
build.sh                   builds dist/glasshouse-dock-launcher.zip
dev/mock_server.py         a stand-in for Glasshouse, for a browser
dev/demo/store.json        the settings behind the screenshots in docs/images/
```

The pages are ES5 with a feature check for flex `gap`, like the original dock.

**Try it in a browser** against a stand-in for Glasshouse:

```sh
python3 dev/mock_server.py --tv <tv-ip>
```

Open `http://localhost:8765/home/launcher/` at 1920 × 1080, or `/home/launcher/settings.html` at a phone's width. The stand-in reads the TV's app list, icons and `home-kit.js` with GET requests and never writes to the TV. App opens are printed in the terminal, and settings are kept in `dev/store.json`. Without `--tv` it uses a small built-in app list, and then needs `--kit` pointing at a Glasshouse checkout's `server/assets/home-kit.js`. To act as if an app were in front, open `http://localhost:8765/api/dev/cover?covered=1`, and `=0` to undo.

For screenshots, `--store dev/demo/store.json` uses the demo's settings instead of yours, and `--only` keeps just the listed apps and inputs, so nothing else installed on the TV shows.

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
- LG and webOS are trademarks of LG Electronics; app names and icons in the screenshots belong to their owners.

MIT licence, see [LICENSE](LICENSE).
