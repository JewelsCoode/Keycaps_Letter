<div align="center">

# KEYCAPS LETTER

### Type something. Watch it become something else.

A tactile little typing canvas for turning keyboard input into visual keycap compositions.

<br>

`HTML` &nbsp; `CSS` &nbsp; `JavaScript` &nbsp; `No build step`

</div>

## The idea

Keycaps Letter makes a keyboard feel a little more physical. Press a key and its illustrated keycap appears on the canvas. Build a phrase, move through it, change the atmosphere, then export the result as a PNG.

It is intentionally lightweight: one static page, local assets, and no framework or dependency chain.

## What you can make

| Create | Customize | Export |
| --- | --- | --- |
| Letters, symbols, numbers, and keyboard controls | Light, Dark, Sunset, and Ocean themes | A PNG of the current composition |
| Spaces and line breaks | Custom colors and uploaded background images | A clean image for sharing or saving |
| Playful keyboard-inspired messages | Optional keypress sounds | A fresh canvas whenever you need it |

## Controls

| Key or control | Action |
| --- | --- |
| Any supported key | Add its keycap to the composition |
| `Space` | Add a space |
| `Enter` | Start a new line |
| `Left Arrow` / `Right Arrow` | Move the insertion point |
| `Backspace` | Delete before the insertion point |
| `Delete` | Delete after the insertion point |
| Add button | Open the customization panel |
| `Clear` | Remove the composition and restore the default background |
| `Save PNG` | Export the composition as a PNG image |

## Run it

There are no dependencies and no build tools required.

### Open directly

Open `index.html` in a modern browser, then start typing.

### Use a local server

From the project folder:

```bash
python -m http.server 8000
```

Open <http://localhost:8000>.

## Publish with GitHub Pages

1. Create a GitHub repository and upload the entire project.
2. Keep `index.html`, `click_keycap.mp3`, `plus_keycap.png`, and `keycaps_individual/` together.
3. Open **Settings → Pages** in the repository.
4. Set the source to **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)`, then select **Save**.
6. Open the public URL GitHub provides after the deployment completes.

Because this is a static site, GitHub Pages can serve it directly without a build command.

## Project shape

```text
.
├── index.html                 # The app
├── click_keycap.mp3           # Keypress sound
├── plus_keycap.png            # Customization button icon
└── keycaps_individual/        # Individual keycap images
    ├── manifest.tsv
    └── *.png
```

The `keycaps_individual` directory must stay beside `index.html`; the app loads its images with relative paths.

## Notes

- Works in current Chrome, Edge, Firefox, and Safari releases.
- Browsers may wait for the first user interaction before playing sound.
- Uploaded background images are handled locally in the browser.

## License

No license has been selected yet. Add one before inviting reuse or contributions.
