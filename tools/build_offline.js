// Rebuilds la7em-offline.html from the app files: node tools/build_offline.js
// Keeps the already-compressed photos embedded in the existing file.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

// Images already embedded are kept (their photos are compressed); a cut whose file
// type changed, or that is missing, is embedded from images/.
const TYPES = { '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const embedded = JSON.parse(read('la7em-offline.html').match(/^window\.__LA7EM_IMAGES__ = (.*?);?$/m)[1]);
for (const file of fs.readdirSync(path.join(root, 'images'))) {
  const { name, ext } = path.parse(file);
  const prefix = `data:${TYPES[ext]};base64,`;
  if (!embedded[name] || !embedded[name].startsWith(prefix)) {
    embedded[name] = prefix + fs.readFileSync(path.join(root, 'images', file)).toString('base64');
  }
}
const images = `window.__LA7EM_IMAGES__ = ${JSON.stringify(embedded)};`;
const css = read('styles.css').replace(/url\('\.\/(fonts\/[^']+)'\)/g, (_, f) =>
  `url(data:font/woff2;base64,${fs.readFileSync(path.join(root, f)).toString('base64')})`);
let html = read('index.html');
const scripts = [...html.matchAll(/<script src="\.\/(.+?)"><\/script>/g)].map((m) => m[1]);
const code = [images, ...scripts.map(read)].join('\n');

html = html
  .replace(/ *<link rel="stylesheet"[^>]*>/, () => `  <style>\n${css}\n</style>`)
  .replace(/(\s*<script src="[^"]+"><\/script>)+/, () => `\n\n  <script>\n${code}\n  </script>`);
fs.writeFileSync(path.join(root, 'la7em-offline.html'), html);
console.log('la7em-offline.html rebuilt with', scripts.join(', '));
