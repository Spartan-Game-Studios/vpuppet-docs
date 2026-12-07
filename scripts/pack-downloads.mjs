// Zips each folder in downloads/ into public/downloads/<name>.zip, so the site
// serves it (e.g. /downloads/daz-vrm.zip). Runs before dev and build.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const src = resolve('downloads');
const out = resolve('public/downloads');
mkdirSync(out, { recursive: true });
for (const name of readdirSync(src)) {
  if (!statSync(join(src, name)).isDirectory()) continue;
  const zip = join(out, `${name}.zip`);
  rmSync(zip, { force: true });
  // -X drops extra file attributes; run from downloads/ so the zip holds <name>/...
  execFileSync('zip', ['-qrX', zip, name, '-x', '*.DS_Store'], { cwd: src, stdio: 'inherit' });
  console.log(`packed ${name}.zip`);
}
