// Package the live site as a portable HTML file, including the original font license.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const file = path => new URL(path, root);
const text = path => readFileSync(file(path), 'utf8').replaceAll('\r\n', '\n');
const base64 = path => readFileSync(file(path)).toString('base64');
const embed = (path, mime) => 'data:' + mime + ';base64,' + base64(path);

function replaceRequired(input, original, replacement) {
  if (!input.includes(original)) throw new Error('Missing asset reference: ' + original);
  return input.replaceAll(original, () => replacement);
}

let page = text('index.html');
let css = text('style.css');
page = replaceRequired(page, 'assets/poppy.svg', embed('assets/poppy.svg', 'image/svg+xml'));
for (const name of ['regular', 'bold']) {
  const font = 'assets/fonts/' + name + '.ttf';
  css = replaceRequired(css, font, embed(font, 'font/ttf'));
}
page = replaceRequired(page, '<link rel="preload" as="font" href="assets/fonts/bold.ttf" crossorigin>', '');
page = replaceRequired(page, '<link rel="stylesheet" href="style.css">', '<style>' + css + '</style>');
page = replaceRequired(page, 'assets/mark.svg', embed('assets/mark.svg', 'image/svg+xml'));

// Decode embedded sound samples locally so the app also works from file URLs.
const sounds = ['down', 'up'].map(name => base64('assets/audio/' + name + '.wav'));
const audio = "const waves=['" + sounds.join("', '") +
  "'].map(s=>Promise.resolve(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer));";
const app = text('app.js');
const loader = app.match(/^const waves=.*fetch\(.*$/m)?.[0];
if (!loader) throw new Error('Could not locate the audio loader.');
for (const [name, script] of [['renderer.js', text('renderer.js')], ['app.js', replaceRequired(app, loader, audio)], ['motion.js',text('motion.js')], ['studio.js',text('studio.js')]]) {
  page = replaceRequired(page, '<script src="' + name + '"></script>', '<script>\n' + script + '\n</script>');
}
page = replaceRequired(page, '</body>', '<!--\n' + text('assets/fonts/OFL.txt') + '\n-->\n</body>');
if (/(?:src|href)="(?!data:|https:)|url\(assets\//.test(page)) throw new Error('Unbundled asset in HTML.');

mkdirSync(file('Keycaps/'), { recursive: true });
writeFileSync(file('Keycaps/KeycapsLetter.html'), page);
