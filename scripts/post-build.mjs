// GitHub Pages serves 404.html for any missing file: copy the prerendered /404
// page there. React Router's SPA fallback isn't needed (every page is prerendered).
import { copyFileSync, rmSync } from 'node:fs';

copyFileSync('build/client/404/index.html', 'build/client/404.html');
rmSync('build/client/__spa-fallback.html', { force: true });
// the search index's loader-data twin; the browser reads api/search itself
rmSync('build/client/api/search.data', { force: true });
console.log('wrote build/client/404.html');
