import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useParams } from 'react-router';
import { i18nProvider } from 'fumadocs-ui/i18n';
import type { Route } from './+types/root';
import { Chat } from '@/components/chat';
import { Embed } from '@/components/embed';
import { Provider } from '@/components/provider';
import { NotFound } from '@/components/not-found';
import { i18n, isLocale } from '@/lib/i18n';
import { translations } from '@/lib/layout.shared';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';
import '@fontsource/jetbrains-mono/800.css';
import './global.css';

export const links: Route.LinksFunction = () => [{ rel: 'icon', href: '/icon.png', type: 'image/png' }];

export function Layout({ children }: { children: React.ReactNode }) {
  const { lang: param } = useParams();
  const lang = param && isLocale(param) ? param : i18n.defaultLanguage;

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="flex flex-col min-h-screen">
        <Provider i18n={i18nProvider(translations, lang)}>{children}</Provider>
        {param && isLocale(param) ? (
          <>
            <Chat lang={lang} />
            <Embed />
          </>
        ) : null}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />;
  return (
    <main className="vp-redirect">
      <p>{import.meta.env.DEV && error instanceof Error ? error.message : 'Something went wrong.'}</p>
    </main>
  );
}
