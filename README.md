# natel.app

The website for [Natel](https://github.com/KewinDousse/natel), served at
<https://natel.app> from the root of the `main` branch: the server pulls it
every minute, so a push to `main` is live within one.

It is plain HTML and CSS, with two small scripts: no build step and no
request to another host. To preview it, serve the folder and open the address
it prints:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Content

- `index.html`: the page. Its facts come from the main repository's README
  and `docs/`; update them together.
- `index.md`: the page in Markdown, which Caddy serves at `/` to a request
  that accepts `text/markdown`. Update it with `index.html`.
- `privacy/index.html`: what the site, the demo and Natel's release checks record. Its facts come from
  the server's configuration, outside this repository; update them together.
- `404.html`: the page Caddy answers with when a file doesn't exist, and
  `404.md` its Markdown answer.
- `assets/style.css`: styles, with the app's colours from `src/index.css`,
  except the section backgrounds and rules, which contrast more.
- `assets/tabs.js`: turns the Docker and bare-metal instructions into
  tabs. Without it, both show one after the other. It is a file rather
  than an inline script, so a `script-src 'self'` policy allows it.
- `assets/webmcp.js`: offers `llms.txt` and the page's `compose.yaml` as
  WebMCP tools to an agent in the browser.
- `assets/fonts/`: Work Sans and Big Shoulders (latin and latin-ext subsets)
  from Fontsource, under the SIL Open Font License (`OFL-*.txt`).
- `assets/img/`: the mark, the wordmark and the `og:image` from
  `docs/brand/`. The screenshots come from the demo build, without its
  demo reminders, in light and dark, at 1x and 2x: the desktop at 1280×900
  with Caitlyn Kiramman's page open and the phone at 390×806 on the list,
  for the hero, and two screens at 736×520 for "What it does", Luxanna
  Crownguard's form and the list with its group menu open. The home hero
  always shows the whole desktop, cropped at the bottom on phones and
  beside the text, and adds the phone where there is room. `baikal/`,
  `radicale/` and `xandikos/` show one of the two, see "Header cuts". In the main
  repository, `pnpm brand:images --site ../natel.app/assets/img` renders
  them and copies the `og:image`.
  `linen.webp`, the home
  hero's cloth, is noise blurred along both axes with ImageMagick.

## Header cuts

The header of `baikal/`, `radicale/` and `xandikos/` shows the top of the desktop screenshot, or of the
phone one on small screens. `assets/style.css` cuts them between two rows and
covers the A–Z rail: check both after rendering the screenshots again.

## llms.txt

Its setup advice and server limits, and those `assets/webmcp.js` returns,
come from the main repository's `docs/`; update them together.

## Measured figures

The image size and RAM figures in "Self-host", in `index.html` and
`index.md`, come from the "Build" section of `docs/ARCHITECTURE.md` in
KewinDousse/natel. The note under them gives the platform and date of the
measurement. Update both whenever that section has a new measurement.

## Version

The image tag in "Self-host", in `index.html` and `index.md`, is the minor
version, such as `0.3`, which always points to its newest patch: installs get
fixes without a breaking change. Update it with each minor release of
KewinDousse/natel.

## License

The site is available under the [MIT license](LICENSE). The fonts keep their
own license.

## Screenshot encoding

The website serves lossless WebP screenshots, with width-based sources. The
phone overlay loads lazily so it is not fetched when its layout is hidden, and
the "What it does" screens load lazily, below the fold. The Open Graph image
remains PNG for link previews.

After generating PNG screenshots with `pnpm brand:images --site
../natel.app/assets/img` in the application repository, run
`sh scripts/encode-screenshots.sh` here. The script requires `cwebp`, converts
all sixteen screenshots losslessly and keeps the PNG sources as explicit browser
fallbacks. Refresh the desktop, the phone and both "What it does" screens,
light and dark, together.
There is no deployment build step.
