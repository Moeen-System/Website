// The footer's system status link. It reads the App's live feed and says whether everything is working;
// until the feed answers, or if it can't be reached, it shows the neutral "System status" label.
import { STATUS_OVERALL } from './status_content.js';

const pill = document.querySelector('[data-status-pill]');
if (pill) {
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'ar');
  const show = state => {
    pill.dataset.state = state;
    pill.querySelector('[data-status-text]').textContent = STATUS_OVERALL[state === 'unknown' ? 'loading' : state][lang()];
  };
  fetch(`${pill.dataset.feed}?range=24h`, { headers: { Accept: 'application/json' } })
    .then(response => (response.ok ? response.json() : Promise.reject(new Error('status unavailable'))))
    .then(feed => show(feed?.version === 1 ? feed.overall : 'unknown'))
    .catch(() => show('unknown'));
}
