import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { Link, useParams } from 'react-router';
import { baseOptions } from '@/lib/layout.shared';
import { i18n, isLocale } from '@/lib/i18n';

/** GitHub Pages serves 404.html (prerendered from /404) for any missing file. */
export function NotFound() {
  const { lang: param } = useParams();
  const lang = param && isLocale(param) ? param : i18n.defaultLanguage;
  return (
    <HomeLayout {...baseOptions(lang)}>
      <main className="vp-blog flex-1">
        <header className="vp-blog-head">
          <h1>404</h1>
          <p>
            <Link to={`/${lang}/docs/`}>VPuppet docs →</Link>
          </p>
        </header>
      </main>
    </HomeLayout>
  );
}
