// Fills the system status page from the App's live feed (GET /api/public/status?range=…).
// It redraws when the period changes, refreshes every minute, and draws again from the data it
// already has when the page content is rebuilt for the other language.
import { STATUS_OVERALL, STATUS_RANGES, STATUS_STATES } from './status_content.js';

const content = document.querySelector('[data-product-content]') ?? document;
let range = '24h', feed, failed = false, loading;

const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'ar');
const word = pair => pair[lang()];
const time = (value, withDate) => new Intl.DateTimeFormat(lang() === 'ar' ? 'ar-u-nu-latn' : 'en', withDate
  ? { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }
  : { hour: '2-digit', minute: '2-digit' }).format(new Date(value));
const day = value => new Intl.DateTimeFormat(lang() === 'ar' ? 'ar-u-nu-latn' : 'en', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(value));
const percent = value => (value === null ? '-' : `${Number.isInteger(value) ? value : value.toFixed(2)}%`);

function draw() {
  const page = content.querySelector('[data-status-feed]');
  if (!page) return;
  for (const button of page.querySelectorAll('[data-range]')) button.setAttribute('aria-pressed', String(button.dataset.range === range));
  const banner = page.querySelector('[data-status-banner]');
  const span = word(STATUS_RANGES.find(item => item.id === range).span);
  if (failed && !feed) {
    banner.dataset.state = 'unknown';
    banner.querySelector('[data-status-overall]').textContent = word(STATUS_OVERALL.unknown);
    banner.querySelector('[data-status-updated]').textContent = lang() === 'ar' ? 'حاول مرة أخرى بعد قليل.' : 'Try again in a moment.';
    for (const row of page.querySelectorAll('[data-component]')) {
      row.dataset.state = 'unknown';
      row.querySelector('[data-state-label]').textContent = word(STATUS_STATES.unknown);
    }
    return;
  }
  if (!feed) return;
  banner.dataset.state = feed.overall;
  banner.querySelector('[data-status-overall]').textContent = word(STATUS_OVERALL[feed.overall]);
  banner.querySelector('[data-status-updated]').textContent = (lang() === 'ar' ? 'آخر تحديث ' : 'Updated ') + time(feed.generatedAt);
  for (const group of feed.groups) {
    const section = page.querySelector(`[data-group="${group.id}"]`);
    if (!section) continue;
    const live = group.components.filter(item => item.state !== 'not_configured');
    const worst = live.some(item => item.state === 'outage') ? 'outage' : live.some(item => item.state === 'degraded') ? 'degraded'
      : live.every(item => item.state === 'operational') && live.length ? 'operational' : 'unknown';
    const groupState = section.querySelector('[data-group-state]');
    groupState.dataset.state = worst;
    groupState.querySelector('[data-group-label]').textContent = word(STATUS_STATES[worst]);
    section.querySelector('[data-axis-start]').textContent = span.charAt(0).toUpperCase() + span.slice(1);
    for (const item of group.components) {
      const row = section.querySelector(`[data-component="${item.id}"]`);
      if (!row) continue;
      row.dataset.state = item.state;
      row.querySelector('[data-state-label]').textContent = word(STATUS_STATES[item.state]);
      row.querySelector('[data-uptime]').textContent = percent(item.uptime);
      const bars = row.querySelector('[data-bars]');
      bars.setAttribute('aria-label', item.uptime === null
        ? `${word(STATUS_STATES.none)}, ${span}`
        : (lang() === 'ar' ? `نسبة التشغيل ${percent(item.uptime)} خلال ${span}` : `${percent(item.uptime)} uptime over ${span}`));
      bars.replaceChildren(...item.buckets.map((bucket, index) => {
        const bar = document.createElement('i');
        bar.dataset.state = bucket.state;
        bar.dataset.index = String(index);
        return bar;
      }));
    }
  }
  const since = page.querySelector('[data-status-since]');
  since.textContent = feed.historySince
    ? (lang() === 'ar' ? `يبدأ السجل في ${day(feed.historySince)}.` : `The record starts on ${day(feed.historySince)}.`)
    : '';
}

async function load() {
  const page = content.querySelector('[data-status-feed]');
  if (!page) return;
  const asked = range;
  loading = fetch(`${page.dataset.statusFeed}?range=${asked}`, { headers: { Accept: 'application/json' } })
    .then(response => { if (!response.ok) throw new Error('status unavailable'); return response.json(); })
    .then(data => { if (asked === range && data?.version === 1) { feed = data; failed = false; } })
    .catch(() => { if (asked === range) { failed = true; feed = undefined; } })
    .finally(() => { loading = undefined; draw(); });
  return loading;
}

// ---- The tooltip for one bar: its time span, state, uptime and checks ----------------------------
const tip = () => content.querySelector('#status-tip');
function span(index) {
  const step = feed.bucketSeconds * 1000, from = Date.parse(feed.start) + index * step, to = from + step;
  const daily = feed.bucketSeconds >= 86_400;
  const format = value => (daily ? day(value) : time(value, true));
  const ar = lang() === 'ar';
  if (daily) return format(from);
  if (to > Date.parse(feed.generatedAt)) return ar ? `${format(from)} حتى الآن` : `${format(from)} until now`;
  return ar ? `${format(from)} إلى ${time(to)}` : `${format(from)} to ${time(to)}`;
}
function showTip(bar) {
  const box = tip(), row = bar.closest('[data-component]');
  if (!box || !feed || !row) return;
  const item = feed.groups.flatMap(group => group.components).find(entry => entry.id === row.dataset.component);
  const bucket = item?.buckets[Number(bar.dataset.index)];
  if (!bucket) return;
  const ar = lang() === 'ar', passed = bucket.checks - bucket.outage;
  const lines = bucket.checks ? [
    [ar ? 'نسبة التشغيل' : 'Uptime', percent(Math.round(passed / bucket.checks * 10_000) / 100)],
    [ar ? 'الفحوص الناجحة' : 'Checks passed', ar ? `${passed} من ${bucket.checks}` : `${passed} of ${bucket.checks}`],
    ...(bucket.degraded ? [[ar ? 'أداء متأثر' : 'Degraded', String(bucket.degraded)]] : []),
  ] : [];
  box.innerHTML = '';
  const head = document.createElement('b'); head.textContent = span(Number(bar.dataset.index));
  const state = document.createElement('span'); state.className = 'status-tip__state'; state.dataset.state = bucket.state;
  const dot = document.createElement('i'); dot.className = 'status-dot'; dot.dataset.state = bucket.state;
  state.append(dot, word(STATUS_STATES[bucket.state]));
  const list = document.createElement('dl');
  for (const [term, value] of lines) {
    const dt = document.createElement('dt'); dt.textContent = term;
    const dd = document.createElement('dd'); dd.textContent = value;
    list.append(dt, dd);
  }
  box.append(head, state, ...(lines.length ? [list] : []));
  box.hidden = false;
  const rect = bar.getBoundingClientRect(), width = box.offsetWidth, height = box.offsetHeight;
  const left = Math.min(Math.max(8, rect.left + rect.width / 2 - width / 2), innerWidth - width - 8);
  const top = rect.top - height - 10 < 8 ? rect.bottom + 10 : rect.top - height - 10;
  box.style.left = `${left}px`; box.style.top = `${top}px`;
}
const hideTip = () => { const box = tip(); if (box) box.hidden = true; };
content.addEventListener('pointerover', event => { const bar = event.target.closest?.('.status-bars i'); if (bar) showTip(bar); });
content.addEventListener('pointerout', event => { if (event.target.closest?.('.status-bars i')) hideTip(); });
addEventListener('scroll', hideTip, { passive: true });

content.addEventListener('click', event => {
  const button = event.target.closest?.('[data-range]');
  if (!button || button.dataset.range === range) return;
  range = button.dataset.range;
  feed = undefined;
  draw();
  void load();
});
// The page content is rebuilt when the language changes; draw again from the data in hand.
new MutationObserver(() => { if (content.querySelector('[data-status-feed]:not([data-drawn])')) { content.querySelector('[data-status-feed]').dataset.drawn = ''; draw(); } })
  .observe(content, { childList: true });
content.querySelector('[data-status-feed]')?.setAttribute('data-drawn', '');
void load();
setInterval(() => { if (!document.hidden && !loading) void load(); }, 60_000);
