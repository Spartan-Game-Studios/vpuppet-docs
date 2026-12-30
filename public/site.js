/*
 * What the site does besides Bloody: ASK (the docs chatbot) and the messages to
 * the VPuppet app. Plain JavaScript, served as it is.
 */
(() => {
  'use strict';
  const SITE = 'https://vpuppet.spartangamestudios.com';
  const lang = () => document.documentElement.lang;

  // ---------------------------------------------------------------- in the app
  // VPuppet shows this site in a frame (HELP, USER GUIDE: src/app/guide.ts in
  // the app), where links to other sites and downloads can't open. Framed, the
  // site hands those to the app, says which page is showing, and passes on Esc.
  // Shipped versions of the app rely on these messages: don't change them.
  if (window.parent !== window) {
    const post = (m) => window.parent.postMessage({ source: 'vpuppet-docs', ...m }, '*');
    let shown = '';
    const page = () => {
      if (location.pathname !== shown) post({ type: 'page', path: (shown = location.pathname) });
    };
    page();
    document.addEventListener('bd-page', page);
    window.addEventListener('click', (e) => {
      const a = e.target?.closest?.('a[href]');
      if (!a || (a.origin === location.origin && !a.pathname.startsWith('/downloads/'))) return;
      e.preventDefault();
      e.stopPropagation();
      post({ type: 'open', url: a.href });
    }, true);
    window.addEventListener('keydown', (e) => {
      // Esc closes the site's own dialogs and menus first.
      if (e.key === 'Escape' && !document.querySelector('dialog[open], [role="dialog"], details.bd-menu[open], .bd-menu [open], :popover-open')) post({ type: 'close' });
    }, true);
  }

  // ---------------------------------------------------------------------- ASK
  // Questions go to the docs-chat service on our own server, which finds the
  // matching sections and asks Claude to answer from them; answers stream back
  // as server-sent events. The conversation is only in this tab
  // (sessionStorage), and CLEAR removes it.
  const ENDPOINT = 'https://docs-chat.daemongate.io/api/chat';
  const MAX_Q = 600;
  const KEY = 'vpuppet-docs-chat';
  const STRINGS = {
    "en": {
      "button": "Ask",
      "title": "Ask the docs",
      "intro": "Ask anything about VPuppet. Answers come from this documentation.",
      "examples": [
        "My webcam doesn’t start",
        "How do I use VPuppet in OBS?",
        "How do I connect SlimeVR trackers?"
      ],
      "placeholder": "Your question",
      "send": "Send",
      "stop": "Stop",
      "clear": "Clear conversation",
      "close": "Close",
      "thinking": "Reading the docs",
      "sources": "Sources",
      "disclaimer": "Answers are written by Claude (Anthropic) from these docs and can be wrong. Your question is sent to our server and to Anthropic to answer it; don’t include personal information.",
      "stopped": "Stopped.",
      "errRate": "That’s a lot of questions in a short time. Try again in a few minutes.",
      "errBusy": "The assistant is busy right now. Try again shortly, or search the docs.",
      "errFailed": "Something went wrong while answering. Try again, or search the docs.",
      "errOffline": "Couldn’t reach the assistant. Check your connection and try again."
    },
    "ru": {
      "button": "Спросить",
      "title": "Вопрос по документации",
      "intro": "Спросите что угодно о VPuppet. Ответы берутся из этой документации.",
      "examples": [
        "Веб-камера не запускается",
        "Как использовать VPuppet в OBS?",
        "Как подключить трекеры SlimeVR?"
      ],
      "placeholder": "Ваш вопрос",
      "send": "Отправить",
      "stop": "Остановить",
      "clear": "Очистить разговор",
      "close": "Закрыть",
      "thinking": "Читаю документацию",
      "sources": "Источники",
      "disclaimer": "Ответы пишет Claude (Anthropic) по этой документации, и они могут быть неточными. Вопрос отправляется на наш сервер и в Anthropic для ответа; не указывайте личные данные.",
      "stopped": "Остановлено.",
      "errRate": "Слишком много вопросов за короткое время. Попробуйте через несколько минут.",
      "errBusy": "Ассистент сейчас занят. Попробуйте чуть позже или воспользуйтесь поиском.",
      "errFailed": "Не удалось ответить. Попробуйте ещё раз или воспользуйтесь поиском.",
      "errOffline": "Не удалось связаться с ассистентом. Проверьте подключение и попробуйте снова."
    },
    "zh-CN": {
      "button": "提问",
      "title": "向文档提问",
      "intro": "关于 VPuppet 的任何问题都可以问。回答来自本文档。",
      "examples": [
        "摄像头无法启动",
        "如何在 OBS 中使用 VPuppet？",
        "如何连接 SlimeVR 追踪器？"
      ],
      "placeholder": "你的问题",
      "send": "发送",
      "stop": "停止",
      "clear": "清空对话",
      "close": "关闭",
      "thinking": "正在查阅文档",
      "sources": "来源",
      "disclaimer": "回答由 Claude（Anthropic）根据本文档生成，可能有误。你的问题会发送到我们的服务器和 Anthropic 以生成回答；请勿包含个人信息。",
      "stopped": "已停止。",
      "errRate": "短时间内提问过多，请几分钟后再试。",
      "errBusy": "助手正忙，请稍后再试，或使用文档搜索。",
      "errFailed": "回答时出错。请重试，或使用文档搜索。",
      "errOffline": "无法连接到助手。请检查网络后重试。"
    },
    "es": {
      "button": "Preguntar",
      "title": "Pregunta a la documentación",
      "intro": "Pregunta lo que quieras sobre VPuppet. Las respuestas salen de esta documentación.",
      "examples": [
        "Mi webcam no arranca",
        "¿Cómo uso VPuppet en OBS?",
        "¿Cómo conecto los trackers de SlimeVR?"
      ],
      "placeholder": "Tu pregunta",
      "send": "Enviar",
      "stop": "Detener",
      "clear": "Borrar conversación",
      "close": "Cerrar",
      "thinking": "Leyendo la documentación",
      "sources": "Fuentes",
      "disclaimer": "Las respuestas las escribe Claude (Anthropic) a partir de esta documentación y pueden contener errores. Tu pregunta se envía a nuestro servidor y a Anthropic para responderla; no incluyas datos personales.",
      "stopped": "Detenido.",
      "errRate": "Demasiadas preguntas en poco tiempo. Vuelve a intentarlo en unos minutos.",
      "errBusy": "El asistente está ocupado. Inténtalo en un momento o usa la búsqueda.",
      "errFailed": "Algo falló al responder. Inténtalo de nuevo o usa la búsqueda.",
      "errOffline": "No se pudo contactar con el asistente. Revisa tu conexión e inténtalo de nuevo."
    }
  };
  const s = STRINGS[lang()] ?? STRINGS.en;
  const ICONS = {
    clear: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5"/>',
    close: '<path d="M5 5l14 14M19 5L5 19"/>',
    send: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    stop: '<path d="M6 6h12v12H6z"/>',
  };

  // No HTML from an answer is ever inserted: elements are built one by one.
  const el = (tag, props = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v);
    }
    e.append(...kids);
    return e;
  };
  const iconButton = (icon, label, props) => {
    const b = el('button', { type: 'button', 'aria-label': label, title: label, class: 'vp-ask-icon', ...props });
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[icon] + '</svg>';
    return b;
  };
  const decode = (u) => {
    try {
      return decodeURI(u);
    } catch {
      return u;
    }
  };
  const link = (href, text) => {
    // Pages of this site open here; anything else in a new tab (in the app's frame, in the browser).
    const local = href === SITE || href.startsWith(SITE + '/');
    return el('a', local ? { href: href.slice(SITE.length) || '/' } : { href, target: '_blank', rel: 'noopener noreferrer' }, text);
  };
  const lines = (text) => text.split('\n').flatMap((part, i) => (i ? [el('br'), part] : [part]));

  // **bold**, `code`, [text](https://...) and bare https:// addresses.
  function inline(text) {
    const out = [];
    const re = /\*\*([^*]+)\*\*|`([^`]+)`|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|(https:\/\/[^\s)\]>"'`]+[^\s)\]>"'`.,;:!?])/g;
    let last = 0;
    for (const m of text.matchAll(re)) {
      if (m.index > last) out.push(...lines(text.slice(last, m.index)));
      if (m[1] !== undefined) out.push(el('strong', {}, m[1]));
      else if (m[2] !== undefined) out.push(el('code', {}, m[2]));
      else if (m[3] !== undefined) out.push(m[4].startsWith('https://') ? link(m[4], m[3]) : m[3]);
      else out.push(link(m[5], decode(m[5]).replace(SITE, '')));
      last = m.index + m[0].length;
    }
    if (last < text.length) out.push(...lines(text.slice(last)));
    return out;
  }

  // Paragraphs, numbered and bulleted lists.
  function markdown(md) {
    const out = [];
    const ls = md.replace(/\r/g, '').split('\n');
    const ol = /^\s*\d+[.)]\s+/;
    const ul = /^\s*[-*•]\s+/;
    let i = 0;
    while (i < ls.length) {
      if (!ls[i].trim()) {
        i++;
        continue;
      }
      if (ol.test(ls[i]) || ul.test(ls[i])) {
        const ordered = ol.test(ls[i]);
        const re = ordered ? ol : ul;
        const items = [];
        while (i < ls.length && (re.test(ls[i]) || (/^\s{2,}\S/.test(ls[i]) && items.length))) {
          if (re.test(ls[i])) items.push(ls[i].replace(re, ''));
          else items[items.length - 1] += '\n' + ls[i].trim();
          i++;
        }
        out.push(el(ordered ? 'ol' : 'ul', {}, ...items.map((t) => el('li', {}, ...inline(t)))));
        continue;
      }
      const para = [];
      while (i < ls.length && ls[i].trim() && !ol.test(ls[i]) && !ul.test(ls[i])) para.push(ls[i++].replace(/^#+\s*/, ''));
      out.push(el('p', {}, ...inline(para.join('\n'))));
    }
    return out;
  }

  // The sources the answer links to (an off-topic answer gets none). A link to a section
  // matches that section; a link to a whole page matches every section of it.
  function cited(t) {
    const norm = (u) => decode(u).replace(/\?.*$/, '').replace(/\/(#|$)/, '$1');
    const links = [...t.a.matchAll(/https:\/\/vpuppet\.spartangamestudios\.com[^\s)\]>"'`]*/g)].map((m) => norm(m[0].replace(/[.,;:!?]+$/, '')));
    const exact = new Set(links);
    const pages = new Set(links.filter((l) => !l.includes('#')));
    return t.sources.filter((src) => exact.has(norm(src.url)) || pages.has(norm(src.url).replace(/#.*$/, '')));
  }

  let turns = [];
  let abort = null;
  const save = (open) => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ open, turns: turns.filter((t) => t.done && !t.error) }));
    } catch {}
  };

  const opener = el('button', { type: 'button', class: 'vp-ask-open', onclick: () => show(true) }, s.button);
  opener.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/></svg>');
  const list = el('div', { class: 'vp-ask-list', 'aria-live': 'polite' });
  const box = el('textarea', { rows: 2, maxlength: MAX_Q, placeholder: s.placeholder, 'aria-label': s.placeholder });
  const sendButton = iconButton('send', s.send, { type: 'submit' });
  const stopButton = iconButton('stop', s.stop, { hidden: true, onclick: () => abort?.abort() });
  const clearButton = iconButton('clear', s.clear, {
    onclick: () => {
      if (abort) return;
      turns = [];
      draw();
      save(true);
    },
  });
  const form = el('form', {}, el('div', { class: 'vp-ask-row' }, box, sendButton, stopButton), el('p', { class: 'vp-ask-note' }, s.disclaimer));
  const panel = el('div', { class: 'vp-ask', role: 'dialog', 'aria-modal': 'false', 'aria-label': s.title },
    el('div', { class: 'vp-ask-head' }, el('h2', {}, s.title), clearButton, iconButton('close', s.close, { onclick: () => show(false) })), list, form);

  function draw() {
    clearButton.hidden = !turns.length;
    list.replaceChildren();
    if (!turns.length)
      list.append(el('p', {}, s.intro), ...s.examples.map((ex) => el('button', {
        type: 'button', class: 'vp-ask-example',
        onclick: () => {
          box.value = ex;
          ready();
          box.focus();
        },
      }, ex)));
    for (const t of turns) {
      list.append(el('p', { class: 'vp-ask-q' }, t.q));
      if (t.a) list.append(el('div', { class: 'vp-ask-a' }, ...markdown(t.a)));
      else if (!t.error) list.append(el('p', { class: 'vp-ask-wait' }, s.thinking + '…'));
      if (t.error) list.append(el('p', { class: 'vp-ask-error' }, t.error));
      const src = t.done && !t.error ? cited(t) : [];
      if (src.length) list.append(el('div', { class: 'vp-ask-src' }, el('b', {}, s.sources), el('ul', {}, ...src.map((x) => el('li', {}, link(x.url, x.title))))));
    }
    list.scrollTop = list.scrollHeight;
  }
  const ready = () => (sendButton.disabled = !box.value.trim());

  // The panel is only on the page while it is open, so Esc in the app's frame can tell.
  function show(open, focus = true) {
    if (open) {
      opener.remove();
      document.body.append(panel);
      ready();
      draw();
      if (focus) box.focus();
    } else {
      panel.remove();
      document.body.append(opener);
      if (focus) opener.focus();
    }
    save(open);
  }

  async function ask() {
    const q = box.value.trim().slice(0, MAX_Q);
    if (!q || abort) return;
    box.value = '';
    ready();
    const history = turns.filter((t) => t.done && !t.error).slice(-4).map((t) => ({ q: t.q, a: t.a }));
    const t = { q, a: '', sources: [], done: false };
    turns.push(t);
    const ctl = (abort = new AbortController());
    sendButton.hidden = true;
    stopButton.hidden = false;
    draw();
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ question: q, lang: lang(), path: location.pathname, history }),
        signal: ctl.signal,
      });
      if (!res.ok || !res.body) {
        const code = (await res.json().catch(() => null))?.error;
        throw Object.assign(new Error(), { shown: code === 'rate' ? s.errRate : code === 'daily' || code === 'busy' ? s.errBusy : s.errFailed });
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
          if (ev === 'sources') t.sources = d;
          else if (ev === 'delta') t.a += d;
          else if (ev === 'error') throw Object.assign(new Error(), { shown: s.errFailed });
          draw();
        }
      }
    } catch (e) {
      t.error = ctl.signal.aborted ? (t.a ? undefined : s.stopped) : e.shown ?? s.errOffline;
    } finally {
      t.done = true;
      abort = null;
      sendButton.hidden = false;
      stopButton.hidden = true;
      draw();
      if (panel.isConnected) box.focus();
      save(panel.isConnected);
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    ask();
  });
  box.addEventListener('input', ready);
  box.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      ask();
    }
  });
  panel.addEventListener('keydown', (e) => {
    e.stopPropagation(); // the site's own shortcuts, such as / for search
    if (e.key !== 'Escape') return;
    if (abort) abort.abort();
    else show(false);
  });

  let open = false;
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
    if (Array.isArray(saved?.turns)) turns = saved.turns.map((t) => ({ ...t, done: true }));
    open = !!saved?.open;
  } catch {}
  show(open, false);
})();
