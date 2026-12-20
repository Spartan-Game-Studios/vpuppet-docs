import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { fumadocsMdx } from 'fumadocs-mdx/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  server: { port: 3100 },
  resolve: { tsconfigPaths: true },
  plugins: [
    fumadocsMdx({
      // Images stay at their public/ URLs, with width and height read from the
      // files so pages don't jump as screenshots load.
      globalOptions: { mdxOptions: { remarkImageOptions: { useImport: false, publicDir: 'public' } } },
    }),
    tailwindcss(),
    reactRouter(),
  ],
});
