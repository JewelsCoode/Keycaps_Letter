<div align="center">

# Keycaps Letter

<kbd>H</kbd> <kbd>E</kbd> <kbd>L</kbd> <kbd>L</kbd> <kbd>O</kbd> <kbd>♥</kbd>

Type a message, give each key its own color, and save the result as a PNG.

**HTML** · **CSS** · **JavaScript**

**[Open Keycaps Letter](https://jewelscoode.github.io/Keycaps_Letter/)** · [Download the standalone HTML](https://github.com/JewelsCoode/Keycaps_Letter/raw/refs/heads/main/Keycaps/KeycapsLetter.html)

</div>

## Make your first design

1. Start typing to replace the sample. On a phone, tap the canvas to bring up the keyboard.
2. Open **Keycaps** and pick a swatch for the whole message. Use **+** for a custom color or **Shuffle** for a new combination.
3. Click or tap a single key to recolor it, then choose **Done**. To color several keys together, select them with **Shift** and the arrow keys.
4. Choose **Save PNG** to preview the finished image, then **Download PNG** to keep it.

## Customize the canvas

| Control | What you can change |
| --- | --- |
| **Keycaps** | Choose a single color or a multicolor palette. Drag the size slider to fit more letters on a line. |
| **Background** | Pick a solid color or gradient, toggle the dot grid, or use your own image. |
| **Sound** | Try Clicky, Thock, Creamy, or Pop. Adjust the volume or mute the keys. |
| **Motion** | Try Bounce, Drop, Burst, or Still. Toggle Tilt to straighten the keys and use Replay to hear the sequence again. |
| **Shortcuts** | Insert a heart, star, arrow, or another special key. |

## Keyboard shortcuts

| Action | Keys |
| --- | --- |
| Add a space or start a new line | `Space` or `Enter` |
| Move the cursor | Arrow keys |
| Select a range | `Shift` + arrow keys |
| Select the whole message | `Ctrl / ⌘` + `A` |
| Delete before or after the cursor | `Backspace` or `Delete` |
| Undo | `Ctrl / ⌘` + `Z` |
| Redo | `Ctrl / ⌘` + `Shift` + `Z` |
| Finish coloring | `Esc` |

**Clear** removes the message and restores the default background. Use **Undo** to bring them back. Save your design before closing the tab. The browser remembers sound preferences, but the message and uploaded background stay in the current session.

## Run offline

Download [`KeycapsLetter.html`](https://github.com/JewelsCoode/Keycaps_Letter/raw/refs/heads/main/Keycaps/KeycapsLetter.html) and open it in a browser. The file includes the styles, scripts, fonts, and key sounds.

## How it works

| File | Role |
| --- | --- |
| [`index.html`](./index.html) | HTML for the typing canvas, settings, and PNG preview |
| [`style.css`](./style.css) | CSS for layout, responsive controls, and keypress effects |
| [`app.js`](./app.js) | JavaScript for input, editing, sound, motion, and export |
| [`renderer.js`](./renderer.js) | JavaScript that draws each keycap and background with the Canvas API |
| [`assets/`](./assets/) | SVG logo, DM Sans fonts, and separate WAV samples for pressing and releasing a key |

## Develop and publish

GitHub Pages serves the root of `main` at [jewelscoode.github.io/Keycaps_Letter](https://jewelscoode.github.io/Keycaps_Letter/). The live site runs directly from the source files.

Preview changes with a local HTTP server so the browser can load the audio samples. From the repository root, run `python3 -m http.server 8000` and open [localhost:8000](http://localhost:8000/).

After editing the site, run `node tools/build-offline.mjs` to regenerate the [single-file download](./Keycaps/KeycapsLetter.html). Commit the generated file with the source changes. The packaging script uses only built-in Node.js modules.

## License

DM Sans is distributed under the [SIL Open Font License](./assets/fonts/OFL.txt). No license has been selected for the application code.
