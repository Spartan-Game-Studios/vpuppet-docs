'use client';
import { usePathname } from 'next/navigation';
import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { MessageCircleQuestion, Send, Square, Trash2, X } from 'lucide-react';
import { chatStrings } from '@/lib/chat-strings';
import type { Locale } from '@/lib/i18n';

/**
 * ASK: a docs chatbot. Questions go to the docs-chat service (chat/ in this repo,
 * hosted on our own server), which finds the matching doc sections and asks
 * Claude to answer from them. Answers stream back as server-sent events.
 *
 * Nothing is stored: the conversation lives in this component (and the tab's
 * sessionStorage, so it survives moving between pages) and is cleared on CLEAR.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_CHAT_URL ?? 'https://docs-chat.daemongate.io/api/chat';
const SITE = 'https://vpuppet.spartangamestudios.com';
const MAX_Q = 600;
const KEY = 'vpuppet-docs-chat';

type Source = { title: string; url: string };
type Turn = { q: string; a: string; sources: Source[]; error?: string; done: boolean };

export function Chat({ lang }: { lang: Locale }) {
  const s = chatStrings[lang] ?? chatStrings.en;
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const abort = useRef<AbortController | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  // Keep the conversation across page changes in this tab.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
      if (Array.isArray(saved?.turns)) setTurns(saved.turns.map((t: Turn) => ({ ...t, done: true })));
      if (saved?.open) setOpen(true);
    } catch {}
  }, []);
  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ open, turns: turns.filter((t) => t.done && !t.error) }));
    } catch {}
  }, [open, turns]);

  useEffect(() => {
    if (open) box.current?.focus();
  }, [open]);
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [turns]);

  const close = useCallback(() => {
    setOpen(false);
    opener.current?.focus();
  }, []);

  const send = useCallback(async () => {
    const q = input.trim().slice(0, MAX_Q);
    if (!q || busy) return;
    setInput('');
    setBusy(true);
    const history = turns.filter((t) => t.done && !t.error).slice(-4).map((t) => ({ q: t.q, a: t.a }));
    setTurns((ts) => [...ts, { q, a: '', sources: [], done: false }]);
    const update = (f: (t: Turn) => Turn) => setTurns((ts) => ts.map((t, i) => (i === ts.length - 1 ? f(t) : t)));
    const ctl = new AbortController();
    abort.current = ctl;
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ question: q, lang, path, history }),
        signal: ctl.signal,
      });
      if (!res.ok || !res.body) {
        const code = (await res.json().catch(() => null))?.error;
        throw new Error(code === 'rate' ? s.errRate : code === 'daily' || code === 'busy' ? s.errBusy : s.errFailed);
      }
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      let buf = '';
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += value;
        let cut;
        while ((cut = buf.indexOf('\n\n')) >= 0) {
          const block = buf.slice(0, cut);
          buf = buf.slice(cut + 2);
          const ev = block.match(/^event: (.*)$/m)?.[1];
          const data = block.match(/^data: (.*)$/m)?.[1];
          if (!ev || data === undefined) continue;
          const d = JSON.parse(data);
          if (ev === 'sources') update((t) => ({ ...t, sources: d }));
          else if (ev === 'delta') update((t) => ({ ...t, a: t.a + d }));
          else if (ev === 'error') throw new Error(s.errFailed);
        }
      }
      update((t) => ({ ...t, done: true }));
    } catch (e) {
      const stopped = ctl.signal.aborted;
      update((t) => ({ ...t, done: true, error: stopped ? (t.a ? undefined : s.stopped) : e instanceof Error && e.message !== 'Failed to fetch' ? e.message : s.errOffline }));
    } finally {
      abort.current = null;
      setBusy(false);
      box.current?.focus();
    }
  }, [input, busy, turns, lang, path, s]);

  if (!open)
    return (
      <button
        ref={opener}
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 border-[3px] border-fd-border bg-fd-primary px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-fd-primary-foreground hover:bg-vp-accent hover:text-vp-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring"
      >
        <MessageCircleQuestion className="size-4" aria-hidden />
        {s.button}
      </button>
    );

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={s.title}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          if (busy) abort.current?.abort();
          else close();
        }
      }}
      className="fixed bottom-0 right-0 z-40 flex h-[min(640px,100dvh)] w-full flex-col border-[3px] border-fd-border bg-fd-card text-fd-card-foreground sm:bottom-4 sm:right-4 sm:h-[min(640px,calc(100dvh-2rem))] sm:w-[420px]"
    >
      <div className="flex items-center gap-2 border-b-[3px] border-fd-border px-3 py-2">
        <span className="size-2.5 bg-vp-accent" aria-hidden />
        <h2 className="flex-1 text-sm font-extrabold uppercase tracking-wide">{s.title}</h2>
        {turns.length > 0 && (
          <IconButton label={s.clear} onClick={() => !busy && setTurns([])}>
            <Trash2 className="size-4" />
          </IconButton>
        )}
        <IconButton label={s.close} onClick={close}>
          <X className="size-4" />
        </IconButton>
      </div>

      <div ref={list} className="flex-1 space-y-4 overflow-y-auto px-3 py-3 text-sm" aria-live="polite">
        {turns.length === 0 && (
          <div className="space-y-3 text-fd-muted-foreground">
            <p>{s.intro}</p>
            <div className="flex flex-col items-start gap-1.5">
              {s.examples.map((ex) => (
                <button key={ex} type="button" onClick={() => setInput(ex)} className="border border-fd-border px-2 py-1 text-left text-xs text-fd-foreground hover:bg-fd-accent">
                  {ex}
                </button>
              ))}
            </div>
          </div>
        )}
        {turns.map((t, i) => (
          <div key={i} className="space-y-2">
            <p className="ml-8 border border-fd-border bg-fd-muted px-2.5 py-1.5 whitespace-pre-wrap">{t.q}</p>
            {t.a ? (
              <div className="space-y-2 leading-relaxed">{renderMarkdown(t.a)}</div>
            ) : !t.error ? (
              <p className="text-fd-muted-foreground">
                {s.thinking}
                <span className="animate-pulse">…</span>
              </p>
            ) : null}
            {t.error && <p className="border-l-[3px] border-vp-accent pl-2 text-fd-muted-foreground">{t.error}</p>}
            {t.done && !t.error && cited(t).length > 0 && (
              <div className="border-t border-fd-border pt-1.5 text-xs">
                <span className="font-bold uppercase">{s.sources}</span>
                <ul className="mt-1 space-y-0.5">
                  {cited(t).map((src) => (
                    <li key={src.url}>
                      <Link href={src.url}>{src.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      <form
        className="border-t-[3px] border-fd-border p-2"
        onSubmit={(e) => {
          e.preventDefault();
          void send();
        }}
      >
        <div className="flex items-end gap-2">
          <textarea
            ref={box}
            value={input}
            maxLength={MAX_Q}
            rows={2}
            placeholder={s.placeholder}
            aria-label={s.placeholder}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                void send();
              }
            }}
            className="min-h-[2.75rem] flex-1 resize-none border border-fd-border bg-fd-background px-2 py-1.5 text-sm outline-none focus:border-vp-accent"
          />
          {busy ? (
            <IconButton label={s.stop} onClick={() => abort.current?.abort()} big>
              <Square className="size-4" />
            </IconButton>
          ) : (
            <IconButton label={s.send} submit big disabled={!input.trim()}>
              <Send className="size-4" />
            </IconButton>
          )}
        </div>
        <p className="mt-1.5 text-[11px] leading-snug text-fd-muted-foreground">{s.disclaimer}</p>
      </form>
    </div>
  );
}

/** The sources the answer actually links to (an off-topic answer gets none). A link to a
 * section matches that section; a link to a whole page matches every section of it. */
function cited(t: Turn): Source[] {
  const norm = (u: string) => dec(u).replace(/\?.*$/, '').replace(/\/(#|$)/, '$1');
  const links = [...t.a.matchAll(/https:\/\/vpuppet\.spartangamestudios\.com[^\s)\]>"'`]*/g)].map((m) => norm(m[0].replace(/[.,;:!?]+$/, '')));
  const exact = new Set(links);
  const pages = new Set(links.filter((l) => !l.includes('#')));
  return t.sources.filter((src) => exact.has(norm(src.url)) || pages.has(norm(src.url).replace(/#.*$/, '')));
}

function IconButton(props: { label: string; children: ReactNode; onClick?: () => void; submit?: boolean; big?: boolean; disabled?: boolean }) {
  return (
    <button
      type={props.submit ? 'submit' : 'button'}
      aria-label={props.label}
      title={props.label}
      disabled={props.disabled}
      onClick={props.onClick}
      className={`flex items-center justify-center border-fd-border hover:bg-fd-accent disabled:opacity-40 ${props.big ? 'size-[2.75rem] border-[3px] bg-fd-primary text-fd-primary-foreground hover:bg-vp-accent hover:text-vp-white' : 'size-7 border'}`}
    >
      {props.children}
    </button>
  );
}

function Link({ href, children }: { href: string; children: ReactNode }) {
  // Pages of this site open here; anything else in a new tab (the app's frame hands those to the browser).
  const local = href.startsWith(SITE);
  const to = local ? href.slice(SITE.length) || '/' : href;
  return (
    <a href={to} {...(local ? {} : { target: '_blank', rel: 'noopener noreferrer' })} className="font-medium underline decoration-vp-accent decoration-2 underline-offset-2 hover:text-vp-accent">
      {children}
    </a>
  );
}

// ------------------------------------------------------------ a small, safe markdown subset
// Paragraphs, numbered and bulleted lists, **bold**, `code`, [text](https://…) and bare
// https:// URLs. Everything is built as React elements: no HTML from the model is ever inserted.
function renderMarkdown(md: string): ReactNode[] {
  const out: ReactNode[] = [];
  const lines = md.replace(/\r/g, '').split('\n');
  let i = 0;
  let key = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    const ol = /^\s*\d+[.)]\s+/;
    const ul = /^\s*[-*•]\s+/;
    if (ol.test(line) || ul.test(line)) {
      const ordered = ol.test(line);
      const re = ordered ? ol : ul;
      const items: string[] = [];
      while (i < lines.length && (re.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && items.length))) {
        if (re.test(lines[i])) items.push(lines[i].replace(re, ''));
        else items[items.length - 1] += '\n' + lines[i].trim();
        i++;
      }
      const L = ordered ? 'ol' : 'ul';
      out.push(
        <L key={key++} className={`${ordered ? 'list-decimal' : 'list-disc'} space-y-1 pl-5`}>
          {items.map((it, j) => (
            <li key={j}>{inline(it)}</li>
          ))}
        </L>,
      );
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !ol.test(lines[i]) && !ul.test(lines[i])) para.push(lines[i++].replace(/^#+\s*/, ''));
    out.push(<p key={key++}>{inline(para.join('\n'))}</p>);
  }
  return out;
}

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|`([^`]+)`|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|(https:\/\/[^\s)\]>"'`]+[^\s)\]>"'`.,;:!?])/g;
  let last = 0;
  let k = 0;
  for (const m of text.matchAll(re)) {
    if (m.index! > last) out.push(<Fragment key={k++}>{lines(text.slice(last, m.index))}</Fragment>);
    if (m[1] !== undefined) out.push(<strong key={k++}>{m[1]}</strong>);
    else if (m[2] !== undefined) out.push(<code key={k++} className="border border-fd-border bg-fd-muted px-1 text-[0.9em]">{m[2]}</code>);
    else if (m[3] !== undefined && m[4].startsWith('https://')) out.push(<Link key={k++} href={m[4]}>{m[3]}</Link>);
    else if (m[3] !== undefined) out.push(<Fragment key={k++}>{m[3]}</Fragment>);
    else out.push(<Link key={k++} href={m[5]}>{dec(m[5]).replace(SITE, '')}</Link>);
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push(<Fragment key={k++}>{lines(text.slice(last))}</Fragment>);
  return out;
}

function dec(u: string): string {
  try {
    return decodeURI(u);
  } catch {
    return u;
  }
}

function lines(text: string): ReactNode[] {
  return text.split('\n').flatMap((part, i) => (i ? [<br key={i} />, part] : [part]));
}
