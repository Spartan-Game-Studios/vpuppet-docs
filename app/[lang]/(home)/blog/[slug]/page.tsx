import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { getMDXComponents } from '@/components/mdx';
import { siteText } from '@/lib/layout.shared';
import { formatDate } from '@/lib/date';
import type { Locale } from '@/lib/i18n';
import { blog, source } from '@/lib/source';

export default async function BlogPost({ params }: PageProps<'/[lang]/blog/[slug]'>) {
  const { lang, slug } = await params;
  const page = blog.getPage([slug], lang);
  if (!page) notFound();
  const t = siteText[lang as Locale];
  const MDX = page.data.body;

  return (
    <main className="vp-blog flex-1">
      <article className="vp-post">
        <Link href={`/${lang}/blog/`} className="vp-post-back">
          ← {t.blog}
        </Link>
        <time dateTime={page.data.date}>{formatDate(page.data.date, lang)}</time>
        <h1>{page.data.title}</h1>
        {page.data.description ? <p className="vp-post-lede">{page.data.description}</p> : null}
        <div className="prose">
          {/* links to docs pages (../docs/x.mdx) resolve to the same page in this language */}
          <MDX components={getMDXComponents({ a: createRelativeLink(source, page as never) })} />
        </div>
      </article>
    </main>
  );
}

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  return blog.getPages(params.lang).map((p) => ({ slug: p.slugs[0] }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<'/[lang]/blog/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = blog.getPage([slug], lang);
  if (!page) notFound();
  return { title: page.data.title, description: page.data.description };
}
