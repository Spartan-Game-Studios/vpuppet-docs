import { Link } from 'react-router';
import type { Route } from './+types/home';
import { Logo } from '@/components/logo';
import { siteText } from '@/lib/layout.shared';
import { steamUrl } from '@/lib/shared';
import type { Locale } from '@/lib/i18n';

export function meta({ params }: Route.MetaArgs) {
  const t = siteText[params.lang as Locale];
  return t ? [{ title: `VPuppet · ${t.tagline}` }, { name: 'description', content: t.pitch }] : [];
}

export default function HomePage({ params }: Route.ComponentProps) {
  const lang = params.lang as Locale;
  const t = siteText[lang];

  return (
    <main className="vp-landing flex-1">
      <section className="vp-hero">
        <div className="vp-hero-inner">
          <h1 className="vp-hero-logo">
            <Logo className="h-auto w-full max-w-[640px]" />
          </h1>
          <p className="vp-pitch">{t.pitch}</p>
          <div className="vp-actions">
            <Link to={`/${lang}/docs/`} className="vp-btn vp-btn-ink">
              {t.readDocs} <kbd>→</kbd>
            </Link>
            <a href={steamUrl} className="vp-btn vp-btn-accent" target="_blank" rel="noreferrer noopener">
              {t.buySteam} <kbd>$19.99</kbd>
            </a>
          </div>
          <ul className="vp-meta">
            <li>{t.demoNote}</li>
            <li>{t.platforms}</li>
          </ul>
        </div>
      </section>
      <section className="vp-features">
        {t.features.map((f) => (
          <div key={f.idx} className="vp-feature">
            <h2>
              <span className="vp-idx">{f.idx}</span> {f.title}
            </h2>
            <p>{f.body}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
