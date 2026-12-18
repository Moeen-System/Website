import { STATUS_COMPONENTS, STATUS_OVERALL, STATUS_RANGES, STATUS_STATES } from './status_content.js';

const content = document.querySelector('[data-product-content]');
const page = () => content.querySelector('[data-status-feed]');
const lang = () => document.documentElement.lang === 'en' ? 'en' : 'ar';
const t = (ar, en) => lang() === 'ar' ? ar : en;
const word = pair => pair[lang()];
const formatDate = value => new Intl.DateTimeFormat(t('ar-u-nu-latn', 'en'), {
  day: 'numeric', month: 'short', year: 'numeric',
}).format(new Date(value));
const formatTime = value => new Intl.DateTimeFormat(t('ar-u-nu-latn', 'en'), {
  day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
}).format(new Date(value));
const percent = value => new Intl.NumberFormat(t('ar-u-nu-latn', 'en'), {
  style: 'percent', maximumFractionDigits: 3,
}).format(value / 100);

const rangeParameter = new URLSearchParams(location.search).get('range');
const ranges = new Map(STATUS_RANGES.map(item => [item.id, item]));
const rangeKey = 'deer.status.range';
function savedRange() {
  try { return sessionStorage.getItem(rangeKey); } catch { return null; }
}
let range = [rangeParameter, savedRange()].find(id => ranges.has(id)) ?? STATUS_RANGES[0].id;
const histories = new Map();
let latest, pending, failed = false;
const componentsOf = data => new Map((data?.groups ?? []).flatMap(group => group.components).map(item => [item.id, item]));
const BAR_ORDER = ['outage', 'degraded', 'operational', 'none'];

// A row with a direct check reads its own result. A row that relies on shared checks gets its state,
// bars and uptime from those checks: each bar takes the worst result among them, and uptime is the lowest.
// A check the feed doesn't report, or that this deployment hasn't set up, is left out.
function rowData(id, components) {
  const own = components.get(id);
  const { checks } = STATUS_COMPONENTS[id];
  if (!checks) return own ?? (components.size ? { id, state: 'not_configured', uptime: null, buckets: [] } : undefined);
  const found = checks.map(key => components.get(key)).filter(Boolean);
  const used = found.filter(item => item.state !== 'not_configured');
  if (!found.length) return undefined;
  if (!used.length) return { id, state: 'not_configured', uptime: null, buckets: [] };
  const uptimes = used.map(item => item.uptime).filter(value => value != null);
  const size = Math.max(...used.map(item => item.buckets?.length ?? 0));
  const buckets = Array.from({ length: size }, (_, index) => {
    const parts = used.map(item => item.buckets?.[index]).filter(Boolean);
    const sum = key => parts.reduce((total, part) => total + (part[key] ?? 0), 0);
    const state = BAR_ORDER.find(candidate => parts.some(part => part.state === candidate)) ?? 'none';
    return { state, checks: sum('checks'), outage: sum('outage'), degraded: sum('degraded') };
  });
  return { id, state: worstOf(used.map(item => item.state)), uptime: uptimes.length ? Math.min(...uptimes) : null, buckets };
}

function worstOf(states) {
  if (states.includes('outage')) return 'outage';
  if (states.includes('degraded')) return 'degraded';
  if (!states.length || states.includes('unknown')) return 'unknown';
  if (states.every(state => state === 'not_configured')) return 'not_configured';
  return states.includes('not_configured') ? 'unknown' : 'operational';
}

function draw() {
  const root = page();
  if (!root) return;
  hideTip();
  const selected = histories.get(range);
  const activeRange = ranges.get(range);
  for (const button of root.querySelectorAll('[data-range]')) {
    button.setAttribute('aria-pressed', String(button.dataset.range === range));
  }

  const banner = root.querySelector('[data-status-banner]');
  const overall = latest?.overall ?? (failed ? 'unknown' : 'loading');
  banner.dataset.state = failed ? 'unknown' : overall;
  banner.querySelector('[data-status-overall]').textContent = word(STATUS_OVERALL[failed ? 'unknown' : overall]);
  banner.querySelector('[data-status-updated]').textContent = latest
    ? (failed ? t('آخر تحديث ناجح ', 'Last successful update ') : t('آخر تحديث ', 'Updated ')) + formatTime(latest.generatedAt)
    : failed ? '' : t('يجري التحقق…', 'Checking…');

  const historyNote = root.querySelector('[data-history-note]');
  const historyWindow = selected && `${formatTime(selected.start)} – ${formatTime(selected.generatedAt)} · ${word(activeRange.interval)}`;
  const historyStart = selected?.historySince && Date.parse(selected.historySince) > Date.parse(selected.start)
    ? t(` · تتوفر نتائج منذ ${formatDate(selected.historySince)}`, ` · Results available from ${formatDate(selected.historySince)}`)
    : '';
  historyNote.textContent = failed
    ? selected
      ? t(`تعذّر التحديث. آخر سجل متاح: ${historyWindow}`, `Couldn’t refresh. Last available history: ${historyWindow}`)
      : t('تعذّر جلب سجل هذه الفترة.', 'Couldn’t load history for this range.')
    : historyWindow ? historyWindow + historyStart : t('يجري جلب سجل التشغيل…', 'Loading uptime history…');
  root.querySelector('[data-status-retry]').hidden = !failed;
  root.querySelector('[data-status-since]').textContent = latest?.historySince
    ? t(`يبدأ السجل في ${formatDate(latest.historySince)}.`, `The record starts on ${formatDate(latest.historySince)}.`)
    : '';

  const current = componentsOf(latest);
  const previous = componentsOf(selected);
  for (const section of root.querySelectorAll('[data-group]')) {
    const states = [];
    for (const row of section.querySelectorAll('[data-component]')) {
      const id = row.dataset.component;
      const { checks } = STATUS_COMPONENTS[id];
      const state = checks && !checks.length ? 'unmonitored' : rowData(id, current)?.state ?? 'unknown';
      const label = !latest && pending && state !== 'unmonitored'
        ? t('يجري التحقق…', 'Checking…') : word(STATUS_STATES[state]);
      row.dataset.state = state;
      row.querySelector('.status-dot').dataset.state = state;
      if (state !== 'unmonitored') states.push(state);
      row.querySelector('[data-state-label]').textContent = checks?.length
        ? t(`الفحوص المشتركة: ${label}`, `Shared checks: ${label}`) : label;

      const bars = row.querySelector('[data-bars]');
      if (!bars) continue;
      const item = rowData(id, previous);
      const uptime = row.querySelector('[data-uptime]');
      uptime.hidden = !selected;
      uptime.textContent = item?.uptime == null ? word(STATUS_STATES.none) : percent(item.uptime);
      bars.hidden = !item?.buckets.length;
      if (bars.hidden) {
        bars.replaceChildren();
        continue;
      }
      const description = checks
        ? t(`أدنى نسبة تشغيل بين الفحوص المشتركة: ${uptime.textContent}`, `Lowest uptime among shared checks: ${uptime.textContent}`)
        : t(`نسبة التشغيل: ${uptime.textContent}`, `Uptime: ${uptime.textContent}`);
      bars.setAttribute('aria-label', `${description} · ${historyWindow}`);
      bars.replaceChildren(...item.buckets.map((bucket, index) => {
        const bar = document.createElement('i');
        bar.dataset.state = bucket.state;
        bar.dataset.index = String(index);
        return bar;
      }));
    }
    const groupState = section.querySelector('[data-group-state]');
    const relevant = states.filter(state => state !== 'not_configured');
    const state = relevant.length ? worstOf(relevant) : 'not_configured';
    groupState.dataset.state = state;
    section.querySelector('[data-group-label]').textContent = !latest && pending
      ? t('يجري التحقق…', 'Checking…') : state === 'operational'
        ? t('الفحوص سليمة', 'Checks operational') : word(STATUS_STATES[state]);
  }
}

async function load() {
  const root = page();
  if (!root) return;
  pending?.abort();
  const controller = new AbortController();
  pending = controller;
  const requested = range;
  const url = new URL(root.dataset.statusFeed);
  url.searchParams.set('range', requested);
  const timeout = setTimeout(() => controller.abort(), 12_000);
  failed = false;
  draw();
  try {
    const response = await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('Status feed unavailable');
    const data = await response.json();
    if (data?.version !== 1 || data.range !== requested || !Object.hasOwn(STATUS_OVERALL, data.overall)
      || !Array.isArray(data.groups) || !Number.isFinite(Date.parse(data.start))
      || !Number.isFinite(Date.parse(data.generatedAt)) || !(data.bucketSeconds > 0)) {
      throw new Error('Unexpected status feed');
    }
    if (pending !== controller) return;
    histories.set(requested, data);
    if (!latest || Date.parse(data.generatedAt) >= Date.parse(latest.generatedAt)) latest = data;
  } catch {
    if (pending === controller) failed = true;
  } finally {
    clearTimeout(timeout);
    if (pending === controller) {
      pending = undefined;
      draw();
    }
  }
}

const tip = () => content.querySelector('#status-tip');
let activeBar;
function hideTip() {
  activeBar = undefined;
  const box = tip();
  if (box) box.hidden = true;
}

function positionTip() {
  const box = tip(), rect = activeBar?.getBoundingClientRect();
  if (!box || !rect) return;
  if (!rect.width || rect.bottom < 0 || rect.top > innerHeight) return hideTip();
  const width = box.offsetWidth, height = box.offsetHeight;
  box.style.left = `${Math.min(Math.max(8, rect.left + rect.width / 2 - width / 2), innerWidth - width - 8)}px`;
  box.style.top = `${rect.top - height - 10 < 8 ? rect.bottom + 10 : rect.top - height - 10}px`;
}

function showTip(bar) {
  const feed = histories.get(range), box = tip(), row = bar.closest('[data-component]');
  if (!box || !feed || !row) return;
  const index = Number(bar.dataset.index);
  const bucket = rowData(row.dataset.component, componentsOf(feed))?.buckets[index];
  if (!bucket) return;

  const step = feed.bucketSeconds * 1000;
  const from = Date.parse(feed.start) + index * step;
  const to = Math.min(from + step, Date.parse(feed.generatedAt));
  const head = document.createElement('b');
  head.textContent = `${formatTime(from)} – ${formatTime(to)}`;
  const state = document.createElement('span');
  state.className = 'status-tip__state';
  const dot = document.createElement('i');
  dot.className = 'status-dot';
  dot.dataset.state = bucket.state;
  state.append(dot, word(STATUS_STATES[bucket.state]));
  box.replaceChildren(head, state);
  if (bucket.checks) {
    const passed = bucket.checks - bucket.outage;
    const details = document.createElement('span');
    details.textContent = t(`${passed} من ${bucket.checks} فحصًا دون انقطاع`, `${passed} of ${bucket.checks} checks without an outage`);
    box.append(details);
  }
  activeBar = bar;
  box.hidden = false;
  positionTip();
}

content.addEventListener('pointerover', event => {
  const bar = event.target.closest?.('[data-bars] i');
  if (bar && event.pointerType !== 'touch') showTip(bar);
});
content.addEventListener('pointerout', event => {
  if (event.target.closest?.('[data-bars] i')) hideTip();
});
addEventListener('scroll', positionTip, { passive: true });
addEventListener('resize', positionTip);
content.addEventListener('keydown', event => { if (event.key === 'Escape') hideTip(); });

content.addEventListener('click', event => {
  const bar = event.target.closest?.('[data-bars] i');
  if (bar) showTip(bar);
  else hideTip();
  const button = event.target.closest?.('[data-range]');
  if (button && ranges.has(button.dataset.range) && button.dataset.range !== range) {
    range = button.dataset.range;
    try { sessionStorage.setItem(rangeKey, range); } catch {}
    const url = new URL(location.href);
    url.searchParams.set('range', range);
    window.history.replaceState(null, '', url);
    void load();
  } else if (event.target.closest?.('[data-status-retry]')) {
    void load();
  }
});

// The product page can rebuild its content for a different language.
new MutationObserver(() => {
  const root = page();
  if (!root || root.hasAttribute('data-status-ready')) return;
  root.setAttribute('data-status-ready', '');
  draw();
}).observe(content, { childList: true });
page()?.setAttribute('data-status-ready', '');
void load();
setInterval(() => { if (!document.hidden && !pending) void load(); }, 60_000);
