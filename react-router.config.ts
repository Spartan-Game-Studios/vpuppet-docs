import type { Config } from '@react-router/dev/config';
import { fumadocsMdx } from 'fumadocs-mdx/vite';
import { runnerImport } from 'vite';
import { i18n } from './lib/i18n';

/*
 * A static site: every page is rendered to HTML at build time (build/client/)
 * and hosted as plain files on GitHub Pages. There is no server, so URLs always
 * carry their /<lang>/ prefix and / picks a language in the browser.
 */
export default {
  ssr: false,
  async prerender() {
    const { source, blog } = (
      await runnerImport<typeof import('./lib/source')>('./lib/source.ts', {
        plugins: [fumadocsMdx()],
        resolve: { tsconfigPaths: true },
      })
    ).module;
    const paths = ['/', '/404', '/api/search'];
    for (const lang of i18n.languages) {
      paths.push(`/${lang}`, `/${lang}/blog`);
      for (const page of source.getPages(lang)) paths.push(page.url);
      for (const post of blog.getPages(lang)) paths.push(post.url);
    }
    return paths;
  },
} satisfies Config;
