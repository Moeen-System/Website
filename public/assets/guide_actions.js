import { formatUsdPrice } from './pricing_currency.js';

const container = document.querySelector('[data-product-content]');

function revealSource() {
  const source = document.getElementById(location.hash.slice(1));
  const example = source?.closest('[data-example]');
  if (!example?.hidden) return;
  example.closest('[data-demo]').querySelector(`[data-pick="${example.dataset.example}"]`).click();
  source.scrollIntoView();
}
const fold = value => value.normalize('NFD').replace(/[\p{M}ـ]/gu, '').toLowerCase();

function findAnswers(input) {
  const words = fold(input.value.trim()).split(/\s+/);
  const support = input.closest('.help-center');
  let count = 0;
  for (const group of support.querySelectorAll('[data-topic]')) {
    const title = group.querySelector('h3').textContent;
    let matches = 0;
    for (const item of group.querySelectorAll('details')) {
      const content = fold(title + ' ' + item.textContent);
      item.hidden = !words.every(word => content.includes(word));
      if (!item.hidden) matches++;
    }
    group.hidden = !matches;
    support.querySelector(`a[href="#${group.id}"]`).hidden = !matches;
    count += matches;
  }
  support.querySelector('[data-no-help]').hidden = count !== 0;
  const ar = document.documentElement.lang === 'ar';
  support.querySelector('[data-count]').textContent = input.value.trim()
    ? (ar ? `عدد النتائج ${count}` : `${count} ${count === 1 ? 'answer' : 'answers'}`) : '';
}

container.addEventListener('input', ({ target }) => {
  if (target.matches('[data-find-help]')) findAnswers(target);
  if (target.id === 'seat-range') {
    const cost = target.closest('[data-cost]');
    cost.querySelector('output').value = target.value;
    const delta = cost.querySelector('[data-delta]');
    if (delta) delta.textContent = formatUsdPrice(Number(delta.dataset.delta) * target.valueAsNumber);
    for (const row of cost.querySelectorAll('[data-rate]')) {
      row.querySelector('[data-annual]').textContent = formatUsdPrice(Number(row.dataset.rate) * 12 * target.valueAsNumber);
    }
  }
});

container.addEventListener('click', ({ target }) => {
  if (target.closest('[data-clear-help]')) {
    const input = container.querySelector('[data-find-help]');
    input.value = '';
    findAnswers(input);
    input.focus();
    return;
  }
  const choice = target.closest('[data-pick]');
  if (!choice) return;
  const demo = choice.closest('[data-demo]');
  for (const button of demo.querySelectorAll('[data-pick]')) {
    button.setAttribute('aria-pressed', String(button === choice));
  }
  for (const example of demo.querySelectorAll('[data-example]')) {
    example.hidden = choice.dataset.pick !== example.dataset.example;
  }
});

window.addEventListener('hashchange', revealSource);
revealSource();

// Changes stay inside the current example.
container.addEventListener('click', ({ target }) => {
  const button = target.closest('[data-sample-toggle]');
  if (!button) return;
  const pressed = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(pressed));
  button.firstElementChild.hidden = pressed;
  button.lastElementChild.hidden = !pressed;
});

container.addEventListener('input', ({ target }) => {
  if (target.matches('[data-project-task]')) {
    const project = target.closest('[data-demo]');
    const done = project.querySelectorAll('[data-project-task]:checked').length;
    const progress = project.querySelector('progress');
    progress.value = done;
    for (const total of project.querySelectorAll('[data-total]')) total.textContent = done + ' / ' + progress.max;
  }
  if (target.matches('.mp-range input')) {
    const panel = target.closest('[data-example]');
    panel.querySelector('output').value = target.value + '%';
    const value = Number(target.dataset.amount) * target.valueAsNumber / 100;
    panel.querySelector('[data-weighted] bdi').textContent = value.toLocaleString('en-US');
  }
});
