// Runs after `bloody build`. `footer` in bloody.json is plain text, so this makes
// the word Blood in it a link and adds one to BloodyDocs, on every page.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const link = (url, text, cls = '') => `<a${cls} href="${url}" target="_blank" rel="noreferrer noopener">${text}</a>`;
const blood = link('https://blood-lang.org', 'Blood', ' class="vp-blood"');
const docs = link('https://github.com/madster456/bloody', 'BloodyDocs');
let n = 0;
for (const f of readdirSync('out', { recursive: true })) {
  if (!f.endsWith('.html')) continue;
  const file = join('out', f);
  const html = readFileSync(file, 'utf8');
  const linked = html.replace(/(<p class="bd-foot">[^<]*?)Blood(?=<)/, `$1${blood} · ${docs}`);
  if (linked === html) {
    if (html.includes('class="bd-foot"')) throw new Error(`${file}: its footer does not end with "Blood"`);
    continue;
  }
  writeFileSync(file, linked);
  n++;
}
if (!n) throw new Error('no page has a footer');
console.log(`linked the footer of ${n} pages`);
