import { Suspense, type ComponentProps } from 'react';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { Card } from 'fumadocs-ui/components/card';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { Route } from './+types/docs';
import { getMDXComponents } from '@/components/mdx';
import { NotFound } from '@/components/not-found';
import { baseOptions } from '@/lib/layout.shared';
import type { Locale } from '@/lib/i18n';
import { preloadBody, useBody } from '@/lib/load';
import { source, type DocsPage as Page } from '@/lib/source';
import { pageMeta } from '@/lib/title';

const slugsOf = (splat: string | undefined) => (splat ?? '').split('/').filter(Boolean);

// Prerendered pages need a (build-time) loader; on navigation, load the body first.
export const loader = () => null;
export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const page = source.getPage(slugsOf(params['*']), params.lang);
  if (page) await preloadBody(page.data);
  return null;
}

export function meta({ params }: Route.MetaArgs) {
  const page = source.getPage(slugsOf(params['*']), params.lang);
  return page ? pageMeta(page.data.title, page.data.description) : [];
}

function Content({ page }: { page: Page }) {
  const { body: MDX, toc } = useBody(page.data);
  const A = defaultMdxComponents.a;
  return (
    <DocsPage toc={toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // links to other .mdx files resolve to the same page in the current language
            a: ({ href, ...rest }: ComponentProps<'a'>) => <A {...rest} href={href ? source.resolveHref(href, page) : href} />,
            Card: ({ href, ...rest }: ComponentProps<typeof Card>) => (
              <Card {...rest} href={href ? source.resolveHref(href, page) : href} />
            ),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export default function Docs({ params }: Route.ComponentProps) {
  const lang = params.lang as Locale;
  const page = source.getPage(slugsOf(params['*']), lang);
  const base = baseOptions(lang);
  if (!page) return <NotFound />;

  return (
    <DocsLayout tree={source.getPageTree(lang)} {...base} links={base.links?.filter((l) => 'external' in l && l.external)}>
      <Suspense>
        <Content page={page} />
      </Suspense>
    </DocsLayout>
  );
}
