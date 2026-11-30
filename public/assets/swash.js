// Thmanyah draws a swash on some terminal letters. On the others, lengthen the
// last available join while keeping the word shaped as a single text run.
const TERMINAL_SWASH = 'نقتكفبيىثسشصض';
const JOINS_NEXT = 'بتثجحخسشصضطظعغفقكلمنهيىئ';
const JOINS_PREVIOUS = JOINS_NEXT + 'آأإاةدذرزؤو';
const ARABIC_WORD = /[\u0621-\u064A\u066E-\u06D3][\u0621-\u064A\u066E-\u06D3\p{M}]*/gu;

function lastWord(text) {
  const word = [...text.matchAll(ARABIC_WORD)].at(-1);
  if (!word) return;
  const letters = [...word[0].matchAll(/[^\p{M}]/gu)];
  const last = letters.at(-1)?.[0];
  let display = word[0];
  if (last && !TERMINAL_SWASH.includes(last) && !display.includes('ـ')) {
    for (let i = letters.length - 1; i >= 1; i--) {
      const previous = letters[i - 1][0], next = letters[i][0];
      if (!JOINS_NEXT.includes(previous) || !JOINS_PREVIOUS.includes(next)
        || (previous === 'ل' && 'آأإا'.includes(next))) continue;
      const at = letters[i].index;
      display = display.slice(0, at) + 'ـ' + display.slice(at);
      break;
    }
  }
  return { before: text.slice(0, word.index), display, after: text.slice(word.index + word[0].length) };
}

export const arabicWordmark = lastWord('دير').display;

/** Decorate a generated heading. In a two-tone headline, keep the swash on the lead phrase. */
export function swash(html) {
  if (html.includes('class="swash"')) return html;
  const parts = html.split(/(<[^>]+>)/u);
  const dim = parts.findIndex(part => /^<span\b[^>]*class="[^"]*\bdim\b/.test(part));
  const candidates = parts.flatMap((part, index) => index % 2 === 0 && lastWord(part) ? [index] : []);
  const index = (dim < 0 ? candidates : candidates.filter(i => i < dim)).at(-1) ?? candidates.at(-1);
  if (index === undefined) return html;
  const { before, display, after } = lastWord(parts[index]);
  parts[index] = `${before}<span class="swash">${display}</span>${after}`;
  return parts.join('');
}

export const swashHeaders = html => html.replace(/<(h[1-3]|caption)\b([^>]*)>([\s\S]*?)<\/\1>/g,
  (whole, tag, attributes, inner) => attributes.includes('data-plain') ? whole : `<${tag}${attributes}>${swash(inner)}</${tag}>`);

/** Update the text only, so links and controls inside a heading keep their identity. */
export function swashHeading(heading) {
  if (heading.matches('[data-plain]') || heading.querySelector('.swash')) return;
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const candidates = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement.closest('svg, code, [aria-hidden="true"]') && lastWord(node.textContent)) candidates.push(node);
  }
  const node = candidates.filter(item => !item.parentElement.closest('.dim')).at(-1) ?? candidates.at(-1);
  if (!node) return;
  const { before, display, after } = lastWord(node.textContent);
  const span = document.createElement('span');
  span.className = 'swash';
  span.textContent = display;
  node.replaceWith(before, span, after);
}
