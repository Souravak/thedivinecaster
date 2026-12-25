// GitHub Pages has no server routing: write one real HTML file per page, plus 404.html for everything else.
import { readFileSync, writeFileSync } from 'node:fs';

const SITE = 'https://souravak.github.io/thedivinecaster';
const root = new URL('../build/', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const routes = JSON.parse(readFileSync(new URL('../src/data/routes.json', import.meta.url), 'utf8'));
const noindex = '<meta name="robots" content="noindex" />\n  </head>';

for (const { path, title, description, private: hidden } of routes) {
  if (path === '/') continue;
  let page = html
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${description}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${SITE}${path}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${description}`);
  if (hidden) page = page.replace('</head>', noindex);
  writeFileSync(new URL(`${path.slice(1)}.html`, root), page);
}
writeFileSync(new URL('404.html', root), html.replace(/<title>.*?<\/title>/, '<title>Page not found | TheDIVINEcasteR</title>').replace('</head>', noindex));
console.log(`Wrote ${routes.length - 1} page files and 404.html`);
