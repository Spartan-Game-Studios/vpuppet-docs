import { Suspense } from 'react';
import { Link } from 'react-router';
import type { Route } from './+types/blog-post';
import { getMDXComponents } from '@/components/mdx';
import { NotFound } from '@/components/not-found';
import { siteText } from '@/lib/layout.shared';
import { formatDate } from '@/lib/date';
import type { Locale } from '@/lib/i18n';
import { preloadBody, useBody } from '@/lib/load';
import { blog, type BlogPage } from '@/lib/source';
import { pageMeta } from '@/lib/title';

// Prerendered pages need a (build-time) loader; on navigation, load the body first.
export const loader = () => null;
export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const page = blog.getPage([params.slug], params.lang);
  if (page) await preloadBody(page.data);
  return null;
}

export function meta({ params }: Route.MetaArgs) {
  const page = blog.getPage([params.slug], params.lang);
  return page ? pageMeta(page.data.title, page.data.description) : [];
}

function Body({ page }: { page: BlogPage }) {
  const { body: MDX } = useBody(page.data);
  return <MDX components={getMDXComponents()} />;
}

export default function BlogPost({ params }: Route.ComponentProps) {
  const lang = params.lang as Locale;
  const page = blog.getPage([params.slug], lang);
  if (!page) return <NotFound />;
  const t = siteText[lang];

  return (
    <main className="vp-blog flex-1">
      <article className="vp-post">
        <Link to={`/${lang}/blog/`} className="vp-post-back">
          ← {t.blog}
        </Link>
        <time dateTime={page.data.date}>{formatDate(page.data.date, lang)}</time>
        <h1>{page.data.title}</h1>
        {page.data.description ? <p className="vp-post-lede">{page.data.description}</p> : null}
        <div className="prose">
          <Suspense>
            <Body page={page} />
          </Suspense>
        </div>
      </article>
    </main>
  );
}
