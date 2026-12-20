import Link from 'next/link';
import type { Metadata } from 'next';
import { siteText } from '@/lib/layout.shared';
import { formatDate } from '@/lib/date';
import type { Locale } from '@/lib/i18n';
import { sortedPosts } from '@/lib/source';

export async function generateMetadata({ params }: PageProps<'/[lang]/blog'>): Promise<Metadata> {
  const { lang } = await params;
  const t = siteText[lang as Locale];
  return { title: t.blog, description: t.blogIntro };
}

export default async function BlogIndex({ params }: PageProps<'/[lang]/blog'>) {
  const { lang } = await params;
  const t = siteText[lang as Locale];
  const posts = sortedPosts(lang);

  return (
    <main className="vp-blog flex-1">
      <header className="vp-blog-head">
        <h1>{t.blog}</h1>
        <p>{t.blogIntro}</p>
      </header>
      <ul className="vp-blog-list">
        {posts.map((post) => (
          <li key={post.url}>
            <Link href={`${post.url}/`}>
              <time dateTime={post.data.date}>{formatDate(post.data.date, lang)}</time>
              <h2>{post.data.title}</h2>
              {post.data.description ? <p>{post.data.description}</p> : null}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
