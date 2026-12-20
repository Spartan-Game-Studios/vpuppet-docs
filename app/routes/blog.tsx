import { Link } from 'react-router';
import type { Route } from './+types/blog';
import { siteText } from '@/lib/layout.shared';
import { formatDate } from '@/lib/date';
import type { Locale } from '@/lib/i18n';
import { sortedPosts } from '@/lib/source';
import { pageMeta } from '@/lib/title';

export function meta({ params }: Route.MetaArgs) {
  const t = siteText[params.lang as Locale];
  return t ? pageMeta(t.blog, t.blogIntro) : [];
}

export default function BlogIndex({ params }: Route.ComponentProps) {
  const lang = params.lang as Locale;
  const t = siteText[lang];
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
            <Link to={post.url}>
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
