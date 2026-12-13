'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * VPuppet shows this site in a frame (HELP → USER GUIDE, src/app/guide.ts in
 * the app), where links to other sites and downloads can't open. Framed, the
 * site hands those to the app, says which page is showing, and passes on Esc.
 * On its own in a browser this does nothing.
 */
const post = (m: Record<string, string>) => window.parent.postMessage({ source: 'vpuppet-docs', ...m }, '*');

export function Embed() {
  const path = usePathname();

  useEffect(() => {
    if (window.parent !== window) post({ type: 'page', path });
  }, [path]);

  useEffect(() => {
    if (window.parent === window) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a || (a.origin === location.origin && !a.pathname.startsWith('/downloads/'))) return;
      e.preventDefault();
      post({ type: 'open', url: a.href });
    };
    const onKey = (e: KeyboardEvent) => {
      // Esc closes the site's own search and menus first.
      if (e.key === 'Escape' && !document.querySelector('[role="dialog"], [role="menu"]')) post({ type: 'close' });
    };
    window.addEventListener('click', onClick, true);
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('click', onClick, true);
      window.removeEventListener('keydown', onKey, true);
    };
  }, []);

  return null;
}
