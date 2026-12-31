// Runs after `bloody build`. English pages used to be at /en/..., and shipped
// versions of VPuppet (USER GUIDE), search engines and old answers of ASK still
// link there. Each English page gets a small page at its old
// address that sends the reader on. `redirects` in bloody.json does this too, but
// its pages lose the #section, which VPuppet's links have.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = 'out';
const skip = new Set(['en', 'ru', 'zh-CN', 'es', 'assets', 'cards', 'downloads', 'fonts', 'mcp', 'screenshots', '.well-known']);
const origin = 'https://vpuppet.spartangamestudios.com';
let n = 0;

function walk(path) {
  if (existsSync(join(out, path, 'index.html'))) {
    const to = path ? `/${path}/` : '/';
    mkdirSync(join(out, 'en', path), { recursive: true });
    writeFileSync(join(out, 'en', path, 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>VPuppet</title>
<link rel="canonical" href="${origin}${to}">
<script>location.replace('${to}' + location.search + location.hash)</script>
<noscript><meta http-equiv="refresh" content="0; url=${to}"></noscript>
</head><body><a href="${to}">${origin}${to}</a></body></html>
`);
    n++;
  }
  for (const d of readdirSync(join(out, path), { withFileTypes: true }))
    if (d.isDirectory() && (path || !skip.has(d.name))) walk(path ? `${path}/${d.name}` : d.name);
}
walk('');
if (!existsSync(join(out, 'en/docs/index.html'))) throw new Error('no /en/docs/: the app opens it');
console.log(`wrote ${n} old /en/ addresses`);
