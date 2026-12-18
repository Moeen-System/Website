// The footer's system status link. It always reads "System status"; the dot takes the colour of the
// App's live feed, and the link's tooltip and accessible name say what that state is.
import { STATUS_OVERALL } from './status_content.js';

const pill = document.querySelector('[data-status-pill]');
if (pill) {
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'ar');
  const show = state => {
    pill.dataset.state = state;
    const name = STATUS_OVERALL.loading[lang()];
    pill.querySelector('[data-status-text]').textContent = name;
    const detail = state === 'unknown' ? '' : STATUS_OVERALL[state][lang()];
    if (detail) { pill.title = detail; pill.setAttribute('aria-label', `${name}: ${detail}`); }
    else { pill.removeAttribute('title'); pill.removeAttribute('aria-label'); }
  };
  fetch(`${pill.dataset.feed}?range=24h`, { headers: { Accept: 'application/json' } })
    .then(response => (response.ok ? response.json() : Promise.reject(new Error('status unavailable'))))
    .then(feed => show(feed?.version === 1 ? feed.overall : 'unknown'))
    .catch(() => show('unknown'));
}
