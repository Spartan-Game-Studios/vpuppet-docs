import { createFromSource } from 'fumadocs-core/search/server';
import { source } from '@/lib/source';

/*
 * The search index, written to build/client/api/search at build time and
 * searched in the browser (components/search.tsx uses useStaticSearch). No
 * language is set, so Orama's multilingual tokenizer handles every locale,
 * including Chinese. Page bodies load lazily, so each page's structured text
 * is read here.
 */
const server = createFromSource(source, {
  buildIndex: async (page) => ({
    id: page.url,
    url: page.url,
    title: page.data.title,
    description: page.data.description,
    structuredData: await page.data.structuredData(),
  }),
});

export function loader() {
  return server.staticGET();
}
