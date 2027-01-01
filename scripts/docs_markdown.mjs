// A small Markdown renderer for the Deer docs. It supports the subset described in
// docs/docs_site.md and nothing else, so every page renders the same way.

export const escape = value => String(value)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const icon = (name, classes = 'i') => `<svg class="${classes}" aria-hidden="true"><use href="#d-${name}"/></svg>`;

export function slugify(text) {
  return text.toLowerCase().trim()
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-').replace(/-+/g, '-');
}

export function frontMatter(source) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return { data: {}, body: source };
  const data = {};
  for (const line of match[1].split('\n')) {
    const pair = line.match(/^(\w+):\s*(.*)$/);
    if (pair) data[pair[1]] = pair[2].replace(/^["']|["']$/g, '').trim();
  }
  return { data, body: source.slice(match[0].length) };
}

// Inline formatting. Code spans are protected first so their contents stay literal.
export function inline(text, context) {
  const held = [];
  const hold = html => `\u0000${held.push(html) - 1}\u0000`;
  let out = text.replace(/`([^`]+)`/g, (_, code) => hold(`<code>${escape(code)}</code>`));
  out = out.replace(/<kbd>([^<]+)<\/kbd>/g, (_, key) => hold(`<kbd>${escape(key)}</kbd>`));
  out = out.replace(/\{\{badge:([^}]+)\}\}/g, (_, label) => hold(`<span class="badge">${escape(label.trim())}</span>`));
  out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => hold(image(alt, src, context)));
  out = escape(out);
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const url = href.replace(/&amp;/g, '&');
    const external = /^https?:/.test(url) && !/^https:\/\/(?:docs\.deerapp\.co|deerapp\.co\/(?:en\/)?docs)(?:\/|$)/.test(url);
    const mail = url.startsWith('mailto:');
    context?.links?.push(url);
    return `<a href="${escape(url)}"${external ? ' target="_blank" rel="noopener"' : ''}${external || mail ? ' class="ext"' : ''}>${label}${external ? icon('arrow-up-right', 'i i--ext') : ''}</a>`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>');
  return out.replace(/\u0000(\d+)\u0000/g, (_, index) => held[Number(index)]);
}

function image(alt, src, context) {
  const shot = src.match(/^shot:([a-z0-9_]+)$/);
  const url = shot ? `/assets/shots2/${shot[1]}_${context.locale}_dark.png` : src;
  if (shot) context?.shots?.push(shot[1]);
  return `<img src="${escape(url)}" alt="${escape(alt)}" loading="lazy" decoding="async">`;
}

// Syntax highlighting for the few languages the docs use.
const span = (kind, text) => `<span class="t-${kind}">${escape(text)}</span>`;
function tokenize(code, rules) {
  let out = '';
  let rest = code;
  outer: while (rest) {
    for (const [kind, pattern] of rules) {
      const match = rest.match(pattern);
      if (match && match.index === 0 && match[0]) {
        out += kind ? span(typeof kind === 'function' ? kind(match[0], rest.slice(match[0].length)) : kind, match[0]) : escape(match[0]);
        rest = rest.slice(match[0].length);
        continue outer;
      }
    }
    out += escape(rest[0]);
    rest = rest.slice(1);
  }
  return out;
}
const jsonRules = [
  [(text, after) => /^\s*:/.test(after) ? 'key' : 'str', /^"(?:\\.|[^"\\])*"/],
  ['num', /^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/],
  ['kw', /^(?:true|false|null)\b/],
  ['punc', /^[{}[\],:]/],
  ['cmt', /^\/\/[^\n]*/],
  [null, /^\s+/],
  ['ph', /^<[a-z][a-z0-9-]*>/],
];
const scriptRules = [
  ['cmt', /^\/\/[^\n]*|^\/\*[\s\S]*?\*\//],
  ['str', /^`(?:\\.|[^`\\])*`|^'(?:\\.|[^'\\])*'|^"(?:\\.|[^"\\])*"/],
  ['kw', /^(?:const|let|var|function|return|await|async|import|from|export|if|else|new|throw|try|catch|type|interface|true|false|null|undefined)\b/],
  ['num', /^\d+(?:\.\d+)?/],
  ['fn', /^[A-Za-z_$][\w$]*(?=\()/],
  [null, /^[A-Za-z_$][\w$]*/],
  ['punc', /^[{}()[\];,.]/],
];
const bashRules = [
  ['cmt', /^#[^\n]*/],
  ['str', /^'[^']*'|^"(?:\\.|[^"\\])*"/],
  ['var', /^\$\{?[A-Za-z_][A-Za-z0-9_]*\}?/],
  ['flag', /^--?[A-Za-z][\w-]*/],
  ['ph', /^<[a-z][a-z0-9-]*>/],
  [null, /^[^\s'"#$<-]+|^\s+/],
];
function highlight(code, language) {
  if (language === 'json') return tokenize(code, jsonRules);
  if (['ts', 'js', 'typescript', 'javascript'].includes(language)) return tokenize(code, scriptRules);
  if (['bash', 'sh', 'shell'].includes(language)) {
    return code.split('\n').map(line => {
      const command = line.match(/^(\s*)([a-z][\w.-]*)(?=\s|$)/);
      if (!command || line.trim().startsWith('#')) return tokenize(line, bashRules);
      return command[1] + span('fn', command[2]) + tokenize(line.slice(command[0].length), bashRules);
    }).join('\n');
  }
  if (language === 'http') {
    const [head, ...body] = code.split(/\n\n/);
    const lines = head.split('\n').map((line, index) => {
      if (index === 0) {
        const request = line.match(/^([A-Z]+)(\s+)(\S+)(.*)$/);
        if (request) return span('kw', request[1]) + request[2] + span('str', request[3]) + escape(request[4]);
        const status = line.match(/^(HTTP\/[\d.]+)(\s+)(\d+)(.*)$/);
        if (status) return escape(status[1]) + status[2] + span('num', status[3]) + escape(status[4]);
      }
      const header = line.match(/^([\w-]+)(:)(.*)$/);
      return header ? span('key', header[1]) + span('punc', header[2]) + tokenize(header[3], [['ph', /^<[a-z][a-z0-9-]*>/], [null, /^[^<]+/]]) : escape(line);
    });
    return lines.join('\n') + (body.length ? '\n\n' + tokenize(body.join('\n\n'), jsonRules) : '');
  }
  return escape(code);
}

function codeBlock(info, code, context) {
  const language = (info.match(/^([\w-]+)/) || [])[1] || 'text';
  const title = (info.match(/title="([^"]+)"/) || [])[1];
  const labels = { json: 'JSON', bash: 'Terminal', sh: 'Terminal', shell: 'Terminal', http: 'HTTP', ts: 'TypeScript', js: 'JavaScript', text: 'Text', md: 'Markdown' };
  const copy = context.locale === 'ar' ? 'نسخ' : 'Copy';
  return `<figure class="code" dir="ltr">
<figcaption class="code__bar"><span class="code__title">${icon(language === 'bash' || language === 'sh' ? 'terminal' : 'code', 'i i--sm')}${escape(title || labels[language] || language)}</span><button type="button" class="code__copy" data-copy aria-label="${copy}">${icon('copy', 'i i--sm')}${icon('check', 'i i--sm i--done')}</button></figcaption>
<pre><code class="language-${escape(language)}">${highlight(code.replace(/\n$/, ''), language)}</code></pre>
</figure>`;
}

function heading(level, text, context) {
  const explicit = text.match(/\s*\{#([a-z0-9-]+)\}\s*$/);
  const label = explicit ? text.slice(0, explicit.index).trim() : text.trim();
  let id = explicit ? explicit[1] : slugify(label);
  if (context.ids.has(id)) id += '-' + context.ids.size;
  context.ids.add(id);
  if (level <= 3) context.toc.push({ level, id, text: label.replace(/`/g, '') });
  if (level === 4) return `<h4 class="step__title">${inline(label, context)}</h4>`;
  const anchor = context.locale === 'ar' ? 'رابط هذا القسم' : 'Link to this section';
  return `<h${level} id="${id}"><a class="anchor" href="#${id}" aria-label="${anchor}">${icon('link', 'i i--sm')}</a>${inline(label, context)}</h${level}>`;
}

function table(lines, context) {
  const cells = line => line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(cell => cell.trim().replace(/\\\|/g, '|'));
  const align = cells(lines[1]).map(cell => cell.endsWith(':') && cell.startsWith(':') ? 'center' : '');
  const head = cells(lines[0]).map((cell, index) => `<th${align[index] ? ` style="text-align:${align[index]}"` : ''}>${inline(cell, context)}</th>`).join('');
  const body = lines.slice(2).map(line => `<tr>${cells(line).map((cell, index) => `<td${align[index] ? ` style="text-align:${align[index]}"` : ''}>${inline(cell, context)}</td>`).join('')}</tr>`).join('\n');
  return `<div class="table"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

const calloutLabels = {
  ar: { NOTE: 'ملاحظة', TIP: 'نصيحة', IMPORTANT: 'مهم', WARNING: 'تنبيه', CAUTION: 'تحذير' },
  en: { NOTE: 'Note', TIP: 'Tip', IMPORTANT: 'Important', WARNING: 'Warning', CAUTION: 'Caution' },
};
const calloutIcons = { NOTE: 'info', TIP: 'bulb', IMPORTANT: 'alert', WARNING: 'warning', CAUTION: 'warning' };

function steps(source, context) {
  const parts = source.split(/^(?=#### )/m).filter(part => part.trim());
  return `<ol class="steps">${parts.map(part => {
    const [first, ...rest] = part.split('\n');
    return `<li class="step">${first.startsWith('#### ') ? heading(4, first.slice(5), context) : ''}<div class="step__body">${blocks(first.startsWith('#### ') ? rest.join('\n') : part, context)}</div></li>`;
  }).join('')}</ol>`;
}

function cards(source, context) {
  const items = source.split('\n').filter(line => /^\s*[-*] /.test(line)).map(line => {
    const match = line.match(/^\s*[-*] \[([^\]]+)\]\(([^)]+)\)\s*(.*)$/);
    if (!match) return '';
    const [, title, href, description] = match;
    context.links.push(href);
    const target = context.pages?.get(href);
    return `<a class="card" href="${escape(href)}">${target?.icon ? `<span class="card__icon">${icon(target.icon)}</span>` : ''}<span class="card__text"><strong>${inline(title, context)}</strong>${description ? `<span>${inline(description, context)}</span>` : ''}</span>${icon('arrow-end', 'i i--sm card__arrow flip')}</a>`;
  });
  return `<div class="cards">${items.join('')}</div>`;
}

function tabs(source, context) {
  const parts = source.split(/^@@ /m).filter(part => part.trim());
  const group = `tabs-${context.ids.size}-${context.tabs = (context.tabs || 0) + 1}`;
  const list = parts.map((part, index) => `<button type="button" role="tab" id="${group}-t${index}" aria-controls="${group}-p${index}" aria-selected="${index === 0}"${index ? ' tabindex="-1"' : ''}>${inline(part.split('\n')[0].trim(), context)}</button>`).join('');
  const panels = parts.map((part, index) => `<div role="tabpanel" id="${group}-p${index}" aria-labelledby="${group}-t${index}"${index ? ' hidden' : ''}>${blocks(part.split('\n').slice(1).join('\n'), context)}</div>`).join('');
  return `<div class="tabs" data-tabs><div class="tabs__list" role="tablist">${list}</div>${panels}</div>`;
}

// Common questions: each #### title is a question that opens to its answer.
function questions(source, context) {
  const parts = source.split(/^(?=#### )/m).filter(part => part.startsWith('#### '));
  return `<div class="questions">${parts.map(part => {
    const [first, ...rest] = part.split('\n');
    return `<details class="question"><summary>${inline(first.slice(5).trim(), context)}${icon('chevron-down', 'i i--sm question__chevron')}</summary><div class="question__body">${blocks(rest.join('\n'), context)}</div></details>`;
  }).join('')}</div>`;
}

const isBlockStart = line => /^(```|:::|#{2,4} |>|\||[-*] |\d+\. |!\[|---\s*$)/.test(line);

function list(lines, ordered, context) {
  const items = [];
  for (const line of lines) {
    const start = line.match(ordered ? /^\d+\.\s+(.*)$/ : /^[-*]\s+(.*)$/);
    if (start) items.push([start[1]]);
    else items.at(-1)?.push(line.replace(/^ {2,4}/, ''));
  }
  const tag = ordered ? 'ol' : 'ul';
  return `<${tag}>${items.map(item => {
    const nested = item.slice(1).some(line => /^([-*]|\d+\.) /.test(line) || line.startsWith('```'));
    return `<li>${nested ? blocks(item.join('\n'), context) : inline(item.join(' ').trim(), context)}</li>`;
  }).join('')}</${tag}>`;
}

// Block structure.
export function blocks(source, context) {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const fence = line.match(/^```\s*(.*)$/);
    if (fence) {
      const body = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) body.push(lines[i++]);
      i++;
      out.push(codeBlock(fence[1], body.join('\n'), context));
      continue;
    }
    const container = line.match(/^:::(steps|cards|tabs|questions)\s*$/);
    if (container) {
      const body = [];
      let inFence = false;
      i++;
      while (i < lines.length && (inFence || !/^:::\s*$/.test(lines[i]))) {
        if (/^```/.test(lines[i])) inFence = !inFence;
        body.push(lines[i++]);
      }
      i++;
      const render = { steps, cards, tabs, questions }[container[1]];
      out.push(render(body.join('\n'), context));
      continue;
    }
    const head = line.match(/^(#{2,4}) (.+)$/);
    if (head) { out.push(heading(head[1].length, head[2], context)); i++; continue; }
    if (/^---\s*$/.test(line)) { out.push('<hr>'); i++; continue; }
    if (line.startsWith('>')) {
      const body = [];
      while (i < lines.length && lines[i].startsWith('>')) body.push(lines[i++].replace(/^> ?/, ''));
      const kind = body[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/);
      if (kind) {
        const type = kind[1];
        out.push(`<aside class="callout callout--${type.toLowerCase()}"><div class="callout__head">${icon(calloutIcons[type], 'i i--sm')}<span>${calloutLabels[context.locale][type]}</span></div><div class="callout__body">${blocks(body.slice(1).join('\n'), context)}</div></aside>`);
      } else out.push(`<blockquote>${blocks(body.join('\n'), context)}</blockquote>`);
      continue;
    }
    if (line.startsWith('|') && /^\|?\s*:?-{2,}/.test(lines[i + 1] || '')) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(lines[i++]);
      out.push(table(rows, context));
      continue;
    }
    const bullet = /^[-*] /.test(line), number = /^\d+\. /.test(line);
    if (bullet || number) {
      const body = [];
      const itemStart = number ? /^\d+\. / : /^[-*] /;
      while (i < lines.length) {
        const current = lines[i];
        if (itemStart.test(current) || /^ {2,}\S/.test(current)) { body.push(current); i++; continue; }
        if (!current.trim() && (itemStart.test(lines[i + 1] || '') || /^ {2,}\S/.test(lines[i + 1] || ''))) { i++; continue; }
        break;
      }
      out.push(list(body, number, context));
      continue;
    }
    // A product view: the app fading out, with a bracket and a caption beside it.
    const view = line.match(/^!\[([^\]]*)\]\(view:([a-z0-9_]+) "([^"]+)"\)\s*$/);
    if (view) {
      const [, alt, name, caption] = view;
      const { from = 0.2, to = 0.7 } = context?.views?.[name] ?? {};
      context?.viewNames?.push(name);
      // A scene is drawn for its page, in one picture for wide screens and one for phones.
      if (context?.views?.[name]?.phone) {
        const file = `/assets/docs_views/${name}`;
        out.push(`<figure class="scene"><picture><source media="(max-width: 640px)" srcset="${file}_phone_${context.locale}.webp" width="700" height="${context.views[name].phone * 2}"><img src="${file}_${context.locale}.webp" alt="${escape(alt)}" width="1488" height="800" loading="lazy" decoding="async"></picture><figcaption>${inline(caption, context)}</figcaption></figure>`);
        i++;
        continue;
      }
      out.push(`<figure class="view" style="--from:${from};--to:${to}"><figcaption class="view__caption"><span>${inline(caption, context)}</span></figcaption><span class="view__window"><img src="/assets/docs_views/${name}_${context.locale}.webp" alt="${escape(alt)}" width="1400" height="1120" loading="lazy" decoding="async"></span></figure>`);
      i++;
      continue;
    }
    const figure = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)\s*$/);
    if (figure) {
      out.push(`<figure class="shot"><span class="shot__frame">${image(figure[1], figure[2], context)}</span>${figure[1] ? `<figcaption>${escape(figure[1])}</figcaption>` : ''}</figure>`);
      i++;
      continue;
    }
    const paragraph = [];
    while (i < lines.length && lines[i].trim() && !(paragraph.length && isBlockStart(lines[i]))) paragraph.push(lines[i++].trim());
    out.push(`<p>${inline(paragraph.join(' '), context)}</p>`);
  }
  return out.join('\n');
}

export function render(source, { locale, pages, views = {} }) {
  const { data, body } = frontMatter(source);
  const context = { locale, pages, toc: [], ids: new Set(), links: [], shots: [], views, viewNames: [] };
  const html = blocks(body, context);
  return { data, html, toc: context.toc, links: context.links, shots: context.shots, views: context.viewNames, text: body };
}
