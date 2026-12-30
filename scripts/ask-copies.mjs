// The ASK server (studio-services, services/docs-chat) indexes content/docs/**/*.mdx
// from this repo's main branch, in the syntax the docs had before BloodyDocs. This
// writes such a copy beside every page. Run it after editing a page; `--check` only
// reports copies that are out of date. The site itself does not use them.
// Delete this script and the copies once the server reads .md.
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = 'content/docs';
const check = process.argv.includes('--check');

/** A page as the server reads it. Code blocks stay as they are. */
function copyOf(text) {
  let fence = false;
  return text.split('\n').flatMap((line) => {
    if (/^\s*```/.test(line)) fence = !fence;
    if (fence || /^\s*```/.test(line)) return [line];
    const card = line.match(/^\s*::card\[(.*?)\]\(.*\)\s*$/);
    if (card) return [`**${card[1]}.**`];
    const part = line.match(/^\s*:{2,}\s*([\w-]*)(?:\[(.*?)\])?(?:\{.*\})?\s*$/);
    if (part) return part[2] ? [`**${part[2]}.**`] : [''];
    // The server reads ids in Latin letters alone. It makes the others from the heading, and gets the same.
    const named = line.replace(/^(#{1,6} .*?)\s*\[#([^\]\s]+)\]\s*$/, (all, name, id) => (/^[\w-]+$/.test(id) ? all : name));
    return [named.replace(/(\]\((?!https?:)[^)#\s]*?)\.md(?=[#)])/g, '$1')];
  }).join('\n');
}

const wrong = [];
for (const f of readdirSync(DIR, { recursive: true })) {
  const file = join(DIR, f);
  if (f.endsWith('.mdx') && !existsSync(file.slice(0, -1))) {
    wrong.push(file);
    if (!check) rmSync(file);
  } else if (f.endsWith('.md')) {
    const text = copyOf(readFileSync(file, 'utf8'));
    if (existsSync(`${file}x`) && readFileSync(`${file}x`, 'utf8') === text) continue;
    wrong.push(`${file}x`);
    if (!check) writeFileSync(`${file}x`, text);
  }
}
if (check && wrong.length) {
  console.error(`Out of date for ASK:\n${wrong.join('\n')}\nRun: node scripts/ask-copies.mjs`);
  process.exit(1);
}
console.log(wrong.length ? `wrote ${wrong.length} copies for ASK` : 'the copies for ASK are up to date');
