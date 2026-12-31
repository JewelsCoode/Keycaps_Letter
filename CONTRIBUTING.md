# Contributing to Keycaps Letter

## Send a letter to the gallery

Make a short design at [Keycaps Letter](https://jewelscoode.github.io/Keycaps_Letter/), then choose **Studio → Gallery → Submit my design**. Read the prefilled GitHub issue before submitting. The message and your GitHub handle will be public. Submit only your own work and leave out personal details. Custom uploads are local and will not appear in the gallery.

Maintainers should review the exact letter and check that it opens correctly. For approved entries, apply the `gallery-approved` label, close as completed and lock the issue. The gallery checks these conditions before displaying an entry. Remove the label to withdraw a design.

## Report a bug or suggest a change

Check the [issue list](https://github.com/JewelsCoode/Keycaps_Letter/issues) first. Include your device, browser, what you tried, what you expected and what happened. A short recording or an example letter can help. Use sample text and crop out private details.

## Test a change

1. Work on a branch and keep each pull request focused on one issue.
2. In the project root run `python3 -m http.server 8000` and visit [localhost](http://localhost:8000/).
3. Type a message, color an individual key, undo, redo and replay. Check keyboard navigation and a phone-sized viewport.
4. Test sharing by replacing the public origin and project folder of a copied link with `http://localhost:8000/`, keeping the entire fragment beginning with `#letter=`. Open the local link in another tab.
5. Try PNG, transparent PNG, GIF and video in a supporting browser. Listen for both presses and releases with sound enabled.
6. Run `node tools/build-offline.mjs` and open `Keycaps/KeycapsLetter.html` offline. Include the regenerated file when the app changes.
7. Describe the change, link the issue, and list browsers tested. Include before and after screenshots for visual changes. Submit only material you have permission to contribute.
