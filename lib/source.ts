import { loader } from 'fumadocs-core/source';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { docsRoute } from './shared';
import { i18n } from './i18n';

const docs = defineDocs({
  dir: 'content/docs',
  docs: { schema: pageSchema },
  meta: { schema: metaSchema },
});

// See https://fumadocs.dev/docs/headless/source-api
export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  i18n,
});

/**
 * Blog: content/blog/<slug>.mdx (+ .ru, .zh-CN, .es). `date` is the publish
 * date, YYYY-MM-DD; posts are listed newest first.
 */
const blogPosts = defineDocs({
  dir: 'content/blog',
  docs: { schema: pageSchema.extend({ date: pageSchema.shape.title }) },
  meta: { schema: metaSchema },
});

export const blog = loader({
  baseUrl: '/blog',
  source: blogPosts.toFumadocsSource(),
  i18n,
});

export type BlogPage = ReturnType<typeof blog.getPages>[number];

export function sortedPosts(lang: string): BlogPage[] {
  return blog.getPages(lang).sort((a, b) => b.data.date.localeCompare(a.data.date));
}
