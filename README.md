# Mantel

**A calm Home screen for rooted LG TVs: your apps over a painting, with the clock and the weather.** Mantel replaces LG's Home screen through [Glasshouse](https://github.com/rorygallagher2024/glasshouse), so nothing on the TV is changed and one click puts LG's back.

[![Latest release](https://img.shields.io/github/v/release/jubilant-slips/mantel?label=release&color=white)](../../releases/latest)
[![MIT licence](https://img.shields.io/badge/licence-MIT-white)](LICENSE)
[![Needs Glasshouse 0.161+](https://img.shields.io/badge/Glasshouse-0.161%2B-white)](https://github.com/rorygallagher2024/glasshouse)

![Mantel on an LG TV: three apps along the bottom over Hiroshige's Evening Snow at Kanbara, with the picture's title in the corner](docs/images/hero.jpg)

**[Install Mantel](#install)** · [The five Looks](#five-looks)

- **Calm.** One row of your apps and inputs over a picture. No ads, no recommendations, nothing playing by itself.
- **83 pictures to choose from**, all public domain: paintings from Giotto to Van Gogh, NASA's photographs of space, 1930s posters of the US national parks, Hiroshige's prints and botanical plates.
- **Five Looks.** Pick a whole design in one press, then change any part of it.
- **Set up from the sofa or your phone,** and see each change on the screen as you make it.
- **Light and kind to OLED.** It stops completely while an app is open, and quiet mode moves things aside when the Home screen is left alone.

## Install

You need an LG webOS TV rooted with the [Homebrew Channel](https://github.com/webosbrew/webos-homebrew-channel), and [Glasshouse](https://github.com/rorygallagher2024/glasshouse) 0.161.0 or later. Glasshouse's [install guide](https://rorygallagher2024.github.io/glasshouse/install/) covers both.

Mantel is in Glasshouse's community catalog, so it installs from the dashboard:

1. Open Glasshouse's dashboard in a browser (`http://<tv-ip>:8080/`) and go to the **Home** tab.
2. Under **Choose your launcher**, choose **Custom**, then open **Community launchers**.
3. On Mantel's card, press **Install**, then **Use**.
4. Press Home on the remote.

![Mantel's card under Community launchers on Glasshouse's Home tab, with its picture, description and an Install button](docs/images/install-catalog.jpg)

When a new version is out, Mantel's card offers **Update to** it, and your settings stay. To go back, choose **Glasshouse Home** or **LG Home** under **Choose your launcher**. **Remove** on Mantel's card deletes it and its settings.

### From the zip

On Glasshouse 0.148 to 0.160, download `mantel.zip` from the [latest release](../../releases/latest), switch on **Install app from a URL or file** on the **Apps** tab, then on the **Home** tab choose **Custom**, **Upload a launcher**, and pick the zip. Upload a newer zip the same way to update. A Mantel uploaded this way keeps its settings apart from one installed from the catalog.

## Five Looks

A Look sets the tiles, the background, the clock and quiet mode in one go. Your apps, their icons and the weather stay as they are.

![The five Looks: Gallery, Frame, Clock, Glass and Big & simple, and Frame after a minute with the dock out of the way](docs/images/looks.jpg)

| Look | |
|---|---|
| **Gallery** | A new painting every half hour, colour tiles along the bottom, the clock in the corner. Where Mantel starts. |
| **Frame** | The TV as a picture frame, hung with Hiroshige's prints. After a minute the dock steps aside and leaves the print. |
| **Clock** | A big clock and the date over NASA's photographs of space, darkened. Calm at night. |
| **Glass** | Floating icons in the middle, over Glasshouse's background for the time of day, or your own photos uploaded to Glasshouse. |
| **Big & simple** | Large tiles with their names, a large clock, plain navy. For guests and from across the room. |

Change anything a Look sets and it shows as **Yours**; **Put back** returns it to how it came.

## Settings

On the TV, press Down, then **Settings**. On a phone, scan the QR code under **More**, or open `http://<tv-ip>:8080/home/launcher/settings.html`. Both have the same four tabs: **Look**, **Dock** (your apps and inputs, their order, icons and colours, and how All apps is ordered), **Clock & weather**, and **More**.

The screen itself is shown as you change things. On the TV, highlighting a Look or a picture shows it before you press OK, and Back puts yours back.

![Settings on the TV: the Looks on the left and the Home screen itself on the right](docs/images/settings-tv.jpg)

![Settings on a phone: the Look tab under a live preview, the picture collections, and the Dock tab](docs/images/settings-phone.jpg)

Beyond the Looks you can pick four tile styles and three sizes, the background (pictures from one collection, one picture or a new one every 10 to 60 minutes; Glasshouse's background; a colour or a gradient), how dark it is, where the clock sits and how big it is, the weather's city, and quiet mode's timing.

![The same dock in four styles: colour tiles, glass, liquid glass and icons only](docs/images/styles.jpg)

## On the remote

| Button | |
|---|---|
| Left, Right, OK | Move along the dock and open an app or input. |
| Hold OK on a tile | Move it, or take it out of the dock. |
| Down | Settings, and All apps, A to Z. Hold OK on an app there to add it to the dock. |
| CH + and CH − | A page at a time in All apps. |
| Back | Recent apps. |
| Hold Home | LG's own Home screen. |

The Magic Remote's pointer works too.

## Questions

**Is it safe?** Mantel is a web page that Glasshouse shows in place of LG's Home. It doesn't touch webOS, LG's apps or Glasshouse's files, and if it ever stops answering, Glasshouse puts LG's Home back by itself.

**Which TVs?** It is tested on an LG OLED B4 with webOS 10.3. Older webOS versions are untested; webOS 4's browser may be too old to lay it out. If you try another model, please [say how it went](../../issues/new?template=2-tried-it.yml), whether it works well or not.

**Something not right?** On the TV, open Settings, **More**, **Report a problem** and scan the code: your phone opens GitHub's form with the TV's model, webOS and versions already filled in, ready for a sentence and your own account. Nothing is sent from the TV. Or [report a problem](../../issues/new?template=1-problem.yml) here, with the model and webOS version from Glasshouse's dashboard: **Metrics**, **System info**.

**Does it need the internet?** Only for the weather, from [Open-Meteo](https://open-meteo.com), free and without an account. The pictures are in the zip.

**Can I use my own pictures?** Upload them in Glasshouse's dashboard (Home tab, Background), then choose **Glasshouse** as Mantel's background, or the Glass Look.

**Coming from Glasshouse Dock Launcher 1.x?** That was Mantel's earlier name. Upload `mantel.zip` over it, as in [From the zip](#from-the-zip), to keep your settings; installing from the catalog starts afresh.

## Development

```
launcher/index.html        the Home screen (?preview=1 is the phone's live preview)
launcher/settings-tv.html  settings on the TV
launcher/settings.html     settings on a phone or computer
launcher/dock-data.js      the Looks, the collections, settings and their checks
launcher/gallery/          the pictures, thumbnails, gallery.json and CREDITS.md
build.sh                   builds dist/mantel.zip
dev/mock_server.py         a stand-in for Glasshouse, to try it in a browser
```

The pages are ES5, for the TV's own browser. To try it on a computer, run `python3 dev/mock_server.py --tv <tv-ip>` and open `http://localhost:8765/home/launcher/` at 1920 × 1080. It reads the TV's apps and icons and never writes to the TV. [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) has the rest: adding a Look or a picture, the stand-in's options, and the Glasshouse routes Mantel relies on.

## Credits and licence

- Mantel began as [Glasshouse Dock](https://github.com/SikeXML/glasshouse-dock) by SikeXML (MIT), rebuilt as a custom launcher. The Paintings collection and the dock's first design come from it.
- Made for [Glasshouse](https://github.com/rorygallagher2024/glasshouse) by rorygallagher2024; the settings follow its dashboards' design. Not part of or endorsed by Glasshouse.
- Weather by [Open-Meteo](https://open-meteo.com) (CC BY 4.0).
- Every picture's source and licence is in [launcher/gallery/CREDITS.md](launcher/gallery/CREDITS.md).
- LG and webOS are trademarks of LG Electronics; app names and icons in the screenshots belong to their owners.

MIT licence, see [LICENSE](LICENSE).
