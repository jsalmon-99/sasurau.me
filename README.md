# sasurau.me

Static site: no build step, no dependencies. Push to the branch GitHub Pages serves.

- `work.js`: every frame, series, subject, design piece and article. Edit this one.
- `script.js`: the index, the grease-pencil loop and the viewer.
- `styles.css`: the look. Colours and type size are at the top.
- `images/`: full size. `images/mid/` is 960px tall, `images/thumb/` is 180px tall. A new frame needs all three.
- `fonts/`: Archivo, under the SIL Open Font License.
- `CNAME`: keeps the custom domain. Do not delete it.

## Updating the photos

1. Download the album from Lightroom at full size.
2. Run `./update-photos` here. It takes the newest `lightroom-download` zip in
   Downloads, or give it a zip or a folder. Add `--dry-run` to look first.

It replaces edited photos, asks where new ones belong, and offers to commit and
push. Photos missing from the download stay on the site unless you add
`--remove`. `photos.json` is its record of which photo is which: keep it in the
repo. It needs Python 3.8 or later and Pillow (`pip install Pillow`).
