<div align="center">

# Keycaps Letter

Write a note in mechanical keycaps. Send a link and watch the keys type it back.

[**Try Keycaps Letter**](https://jewelscoode.github.io/Keycaps_Letter/) · [Download the offline app](https://github.com/JewelsCoode/Keycaps_Letter/raw/refs/heads/main/Keycaps/KeycapsLetter.html) · [Find a first issue](https://github.com/JewelsCoode/Keycaps_Letter/issues?q=is%3Aopen+label%3A%22good+first+issue%22)

[![Stars](https://img.shields.io/github/stars/JewelsCoode/Keycaps_Letter?style=flat&color=9670d9)](https://github.com/JewelsCoode/Keycaps_Letter/stargazers)
[![Forks](https://img.shields.io/github/forks/JewelsCoode/Keycaps_Letter?style=flat&color=69bbad)](https://github.com/JewelsCoode/Keycaps_Letter/forks)
[![Application license unspecified](https://img.shields.io/badge/license-unspecified-lightgrey)](#license)

[![Colorful keycaps spelling HELLO, ALOHA and MEOW](assets/demo.gif)](https://jewelscoode.github.io/Keycaps_Letter/)

Built with HTML, CSS and JavaScript by [JewelsCoode](https://github.com/JewelsCoode).

</div>

## Make your first design

1. Start typing to replace the sample. On a phone, tap the canvas to bring up the keyboard.
2. Open **Keycaps** and pick a swatch for the whole message. Use **+** for a custom color or **Shuffle** for a new combination.
3. Click or tap a single key to recolor it, then choose **Done**. To color several keys together, select them with **Shift** and the arrow keys.
4. Choose **Share** and send the link to a friend. They can play your letter with sound, open it quietly or remix it.
5. Use **Export** for a PNG, a transparent sticker, an animated GIF or a video with switch sounds. Video format and support depend on the browser. Leave the tab open until recording finishes.

**Try a surprise.** Type `meow` to meet Poppy. Type `rainbow` to switch on RGB glow.

## Inside Studio

- **Design** offers four extra palettes and six switch sounds. Add a picture to a key or try your own audio clip up to two seconds long.
- **Gallery** has four designs to remix. Submit a short, original letter as a public GitHub issue for review. Approved community designs load online.
- **Typing test** tracks words per minute and accuracy. Practice a new phrase or retry the daily challenge to beat your local best.

Anyone with a share link can read its contents. Links include text, colors and effects, and leave out uploaded sounds and pictures. Use an export to keep your custom media. GIFs and videos show a typing sequence and omit some live effects, including paw taps.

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
| [`index.html`](./index.html) | HTML for the typing canvas, settings, and export controls |
| [`style.css`](./style.css) | CSS for layout, responsive controls, and keypress effects |
| [`app.js`](./app.js) | JavaScript for input, editing, sound, motion, and keyboard shortcuts |
| [`studio.js`](./studio.js) | Design tools, shared letters, gallery and typing practice |
| [`motion.js`](./motion.js) | Animated GIF encoder and video recording |
| [`renderer.js`](./renderer.js) | JavaScript that draws each keycap and background with the Canvas API |
| [`assets/`](./assets/) | SVG logo, DM Sans fonts, and separate WAV samples for pressing and releasing a key |

## Develop and publish

GitHub Pages serves the root of `main` at [jewelscoode.github.io/Keycaps_Letter](https://jewelscoode.github.io/Keycaps_Letter/). The live site runs directly from the source files.

Preview changes with a local HTTP server so the browser can load the audio samples. From the repository root, run `python3 -m http.server 8000` and open [localhost:8000](http://localhost:8000/).

After editing the site, run `node tools/build-offline.mjs` to regenerate the [single-file download](./Keycaps/KeycapsLetter.html). Commit the generated file with the source changes. The packaging script uses only built-in Node.js modules.

## Join in

If you enjoyed making a letter, star the repository to find it again. If something felt awkward on your keyboard or phone, [tell me what happened](https://github.com/JewelsCoode/Keycaps_Letter/issues/new). See the [contribution guide](CONTRIBUTING.md) for testing steps and gallery submissions.

## License

DM Sans is distributed under the [SIL Open Font License](./assets/fonts/OFL.txt). No license has been selected for the application code.
