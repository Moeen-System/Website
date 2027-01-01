// Deer docs: language, search, copy, tabs, table of contents and the mobile menu.
(() => {
  const root = document.documentElement;
  const body = document.body;
  const KEY = 'moeen.landing.locale';
  const locale = () => (root.lang === 'en' ? 'en' : 'ar');
  // Search results stay in the address's language.
  const prefix = root.dataset.pageLocale === 'en' ? '/en' : '';
  const t = (ar, en) => (locale() === 'ar' ? ar : en);
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Language
  function applyLocale(next) {
    root.lang = next;
    root.dir = next === 'ar' ? 'rtl' : 'ltr';
    root.classList.remove('i18n-pending');
    document.title = body.dataset['title' + (next === 'ar' ? 'Ar' : 'En')] || document.title;
    for (const name of ['aria-label', 'placeholder', 'title']) {
      const key = name.replace(/-(\w)/g, (_, c) => c.toUpperCase());
      document.querySelectorAll(`[data-${name}-${next}]`).forEach(node => node.setAttribute(name, node.dataset[key + (next === 'ar' ? 'Ar' : 'En')]));
    }
    document.querySelectorAll('.code__copy').forEach(button => button.setAttribute('aria-label', t('نسخ', 'Copy')));
    if (searchIndex) runSearch();
    spy();
  }
  document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => {
    const next = locale() === 'ar' ? 'en' : 'ar';
    // Each docs page has an Arabic address and an English one under /en/.
    if (window.deerLanguage?.(next)) return;
    try { localStorage.setItem(KEY, next); } catch {}
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    url.pathname = (next === 'en' ? '/en' : '') + url.pathname.replace(/^\/en\//, '/');
    location.assign(url);
  }));
  document.querySelectorAll('[data-mod]').forEach(node => { node.textContent = mac ? '⌘' : 'Ctrl'; });

  // Fill the mark once on arrival, as the waitlist page does.
  if (!reduced) { setTimeout(() => body.classList.add('filled'), 400); setTimeout(() => body.classList.remove('filled'), 2600); }

  // Mobile menu
  const sidebar = document.getElementById('docs-sidebar');
  const opener = document.querySelector('[data-sidebar-open]');
  function setSidebar(open) {
    body.classList.toggle('sidebar-open', open);
    opener?.setAttribute('aria-expanded', String(open));
    if (open) sidebar.querySelector('[aria-current="page"], a')?.focus({ preventScroll: true });
  }
  opener?.addEventListener('click', () => setSidebar(true));
  document.querySelector('[data-sidebar-close]')?.addEventListener('click', () => { setSidebar(false); opener?.focus(); });
  body.addEventListener('click', event => { if (body.classList.contains('sidebar-open') && !sidebar.contains(event.target) && !opener.contains(event.target)) setSidebar(false); });
  // Bring the open page into view inside the sidebar only. scrollIntoView would also scroll the
  // document, so a page low in the list would open partway down.
  const list = sidebar?.querySelector('.sidebar__scroll');
  const here = list?.querySelector('[aria-current="page"]');
  if (here) list.scrollTop += here.getBoundingClientRect().top - list.getBoundingClientRect().top - (list.clientHeight - here.offsetHeight) / 2;

  // Copy code
  document.addEventListener('click', async event => {
    const button = event.target.closest('[data-copy]');
    if (!button) return;
    const code = button.closest('.code').querySelector('pre').innerText;
    try {
      await navigator.clipboard.writeText(code);
      button.classList.add('is-done');
      button.setAttribute('aria-label', t('نُسخ', 'Copied'));
      setTimeout(() => { button.classList.remove('is-done'); button.setAttribute('aria-label', t('نسخ', 'Copy')); }, 1600);
    } catch {}
  });

  // Copy the whole page as Markdown, ready to paste into an AI assistant.
  document.querySelectorAll('[data-copy-page]').forEach(button => {
    const label = button.querySelector('span');
    const idle = label.textContent;
    button.addEventListener('click', async () => {
      const text = fetch(button.dataset.copyPage).then(response => { if (!response.ok) throw new Error(response.status); return response.text(); });
      try {
        // Safari only allows the write inside the click, so it takes the pending text.
        if (window.ClipboardItem) await navigator.clipboard.write([new ClipboardItem({ 'text/plain': text.then(value => new Blob([value], { type: 'text/plain' })) })]);
        else await navigator.clipboard.writeText(await text);
        button.classList.add('is-done');
        label.textContent = button.dataset.done;
        setTimeout(() => { button.classList.remove('is-done'); label.textContent = idle; }, 1800);
      } catch { location.assign(button.dataset.copyPage); }
    });
  });

  // Tabs
  document.querySelectorAll('[data-tabs]').forEach(group => {
    const tabs = [...group.querySelectorAll('[role="tab"]')];
    const select = tab => tabs.forEach(item => {
      const on = item === tab;
      item.setAttribute('aria-selected', String(on));
      item.tabIndex = on ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !on;
    });
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', event => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (!step) return;
        const next = tabs[(index + (root.dir === 'rtl' ? -step : step) + tabs.length) % tabs.length];
        select(next); next.focus();
      });
    });
  });

  // Table of contents: highlight the section being read.
  let headings = [];
  function spy() {
    const article = document.querySelector(`.article[data-locale="${locale()}"]`);
    headings = article ? [...article.querySelectorAll('.prose h2[id], .prose h3[id]')] : [];
    onScroll();
  }
  function onScroll() {
    const list = document.querySelector(`.toc__list[data-locale="${locale()}"]`);
    if (!list || !headings.length) return;
    const line = innerHeight * 0.28;
    let current = headings[0];
    for (const heading of headings) if (heading.getBoundingClientRect().top < line) current = heading;
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = headings.at(-1);
    list.querySelectorAll('a').forEach(link => link.classList.toggle('is-active', link.dataset.toc === current.id));
  }
  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; onScroll(); }); } }, { passive: true });
  spy();

  // Search
  const dialog = document.getElementById('docs-search');
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  let searchIndex = null, loading = null, items = [], active = 0, returnFocus = null;
  // Arabic search ignores diacritics and letter variants (أ/إ/آ/ا, ة/ه, ى/ي).
  const letters = { 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ة': 'ه', 'ى': 'ي', 'ؤ': 'و', 'ئ': 'ي' };
  const ignored = /[ً-ٰٟـ̀-ͯ]/;
  // Folds text and keeps, for each folded character, its index in the original text.
  function foldMap(text) {
    let folded = '';
    const map = [];
    for (let index = 0; index < text.length; index++) {
      for (const char of text[index].toLowerCase().normalize('NFD')) {
        if (ignored.test(char)) continue;
        folded += letters[char] || char;
        map.push(index);
      }
    }
    map.push(text.length);
    return { folded, map };
  }
  const fold = text => foldMap(text).folded;
  const esc = text => text.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function mark(text, terms) {
    if (!terms.length) return esc(text);
    const { folded, map } = foldMap(text);
    const ranges = [];
    for (const term of terms) { let at = folded.indexOf(term); while (at > -1) { ranges.push([map[at], map[at + term.length - 1] + 1]); at = folded.indexOf(term, at + term.length); } }
    if (!ranges.length) return esc(text);
    ranges.sort((a, b) => a[0] - b[0]);
    let out = '', last = 0;
    for (const [start, end] of ranges) { if (start < last) continue; out += esc(text.slice(last, start)) + '<mark>' + esc(text.slice(start, end)) + '</mark>'; last = end; }
    return out + esc(text.slice(last));
  }
  function snippet(text, terms) {
    if (!text) return '';
    const { folded, map } = foldMap(text);
    const first = Math.min(...terms.map(term => folded.indexOf(term)).filter(index => index > -1));
    if (!Number.isFinite(first) || map[first] < 60) return text.slice(0, 160);
    const at = map[first];
    return '… ' + text.slice(at - 40, at + 120);
  }
  async function load() {
    if (searchIndex) return searchIndex;
    loading ??= fetch('/search_index.json').then(response => response.json()).then(data => {
      for (const list of Object.values(data)) for (const entry of list) entry.f = { p: fold(entry.p), h: fold(entry.h || ''), x: fold(entry.x || entry.d || '') };
      return (searchIndex = data);
    });
    return loading;
  }
  const iconUse = name => `<svg class="i i--sm" aria-hidden="true"><use href="#d-${name}"/></svg>`;
  function render(list, terms) {
    items = list;
    active = 0;
    if (!list.length) {
      results.innerHTML = terms.length ? `<p class="search__empty">${esc(t('لا توجد نتائج لـ', 'No results for'))} «${esc(input.value.trim())}»</p>` : '';
      return;
    }
    let html = '', group = '';
    list.forEach((entry, index) => {
      if (entry.s !== group) { group = entry.s; html += `<p class="search__group">${esc(group)}</p>`; }
      const title = entry.h ? `${mark(entry.h, terms)} <span>· ${esc(entry.p)}</span>` : mark(entry.p, terms);
      html += `<a class="search__item" role="option" id="sr-${index}" href="${prefix}${entry.u}${entry.a ? '#' + entry.a : ''}" aria-selected="${index === 0}"><span class="search__icon">${iconUse(entry.h ? 'hash' : entry.i || 'docs')}</span><span class="search__text"><span class="search__title">${title}</span><span class="search__snippet">${mark(snippet(entry.x || entry.d || '', terms), terms)}</span></span></a>`;
    });
    results.innerHTML = html;
    input.setAttribute('aria-activedescendant', 'sr-0');
  }
  function runSearch() {
    if (!searchIndex) return;
    const list = searchIndex[locale()];
    const terms = fold(input.value.trim()).split(/\s+/).filter(Boolean);
    if (!terms.length) {
      const seen = new Set();
      render(list.filter(entry => !entry.h && !seen.has(entry.u) && seen.add(entry.u)).slice(0, 8), []);
      return;
    }
    const scored = [];
    for (const entry of list) {
      let score = 0;
      for (const term of terms) {
        const s = (entry.f.p.includes(term) ? (entry.h ? 4 : 12) : 0) + (entry.f.h.includes(term) ? 9 : 0) + (entry.f.x.includes(term) ? 2 : 0);
        if (!s) { score = 0; break; }
        score += s + (entry.f.p.startsWith(term) || entry.f.h.startsWith(term) ? 3 : 0);
      }
      if (score) scored.push([score, entry]);
    }
    scored.sort((a, b) => b[0] - a[0]);
    const top = scored.slice(0, 24).map(([, entry]) => entry);
    // Keep results from one section together, in rank order of the section's best hit.
    const order = [...new Set(top.map(entry => entry.s))];
    render(order.flatMap(section => top.filter(entry => entry.s === section)), terms);
  }
  function move(step) {
    if (!items.length) return;
    results.querySelector(`#sr-${active}`)?.setAttribute('aria-selected', 'false');
    active = (active + step + items.length) % items.length;
    const next = results.querySelector(`#sr-${active}`);
    next.setAttribute('aria-selected', 'true');
    next.scrollIntoView({ block: 'nearest' });
    input.setAttribute('aria-activedescendant', next.id);
  }
  async function openSearch() {
    if (!dialog.hidden) return;
    returnFocus = document.activeElement;
    setSidebar(false);
    dialog.hidden = false;
    body.style.overflow = 'hidden';
    input.focus({ preventScroll: true });
    input.select();
    try { await load(); runSearch(); } catch { results.innerHTML = `<p class="search__empty">${esc(t('تعذّر تحميل البحث. حاول مرة أخرى.', 'Search could not load. Try again.'))}</p>`; loading = null; }
  }
  function closeSearch() {
    if (dialog.hidden) return;
    dialog.hidden = true;
    body.style.overflow = '';
    returnFocus?.focus?.();
  }
  document.querySelectorAll('[data-search-open]').forEach(button => button.addEventListener('click', openSearch));
  dialog.querySelector('[data-search-close]').addEventListener('click', closeSearch);
  input.addEventListener('input', runSearch);
  input.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') { event.preventDefault(); move(1); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); move(-1); }
    else if (event.key === 'Enter') { const link = results.querySelector(`#sr-${active}`); if (link) { event.preventDefault(); closeSearch(); location.href = link.href; } }
  });
  results.addEventListener('click', event => { if (event.target.closest('.search__item')) closeSearch(); });
  results.addEventListener('mousemove', event => {
    const item = event.target.closest('.search__item');
    if (!item) return;
    const index = Number(item.id.slice(3));
    if (index !== active) move(index - active);
  });
  document.addEventListener('keydown', event => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName) || event.target.isContentEditable;
    if ((event.key === 'k' || event.key === 'K') && (event.metaKey || event.ctrlKey)) { event.preventDefault(); dialog.hidden ? openSearch() : closeSearch(); }
    else if (event.key === '/' && !typing && dialog.hidden) { event.preventDefault(); openSearch(); }
    else if (event.key === 'Escape') { if (!dialog.hidden) closeSearch(); else if (body.classList.contains('sidebar-open')) { setSidebar(false); opener?.focus(); } }
    else if (event.key === 'Tab' && !dialog.hidden) {
      const focusable = [input, ...results.querySelectorAll('a')];
      const first = focusable[0], last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  applyLocale(locale());
})();
