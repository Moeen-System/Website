// Only the cards in this demo change. Keep one set of cards across all three views.
const preview = document.querySelector('.task-preview');
const lanes = preview.querySelector('.task-lanes');
const week = preview.querySelector('.task-week');
const cards = [...preview.querySelectorAll('.task-card')];
const initial = cards.map(card => ({ ...card.dataset }));
const dialog = preview.querySelector('dialog');
const { status, owner } = dialog.querySelector('form').elements;
const reset = preview.querySelector('[data-reset-tasks]');

function refreshGroups() {
  for (const lane of lanes.children) {
    const count = cards.filter(card => card.dataset.status === lane.dataset.stage).length;
    lane.querySelector('.task-heading span').textContent = count;
  }
  reset.disabled = cards.every(({ dataset }, i) =>
    dataset.status === initial[i].status && dataset.owner === initial[i].owner);
}

function placeCard(card) {
  const { day, status } = card.dataset;
  const target = week.hidden ? lanes.querySelector(`[data-stage="${status}"]`) : week.querySelector(`[data-date="${day}"]`);
  target.append(card);
}

function changeView(view) {
  for (const button of preview.querySelectorAll('[data-view-choice]')) {
    button.setAttribute('aria-pressed', String(button.dataset.viewChoice === view));
  }
  preview.dataset.view = view;
  lanes.hidden = view === 'calendar';
  week.hidden = !lanes.hidden;
  cards.forEach(placeCard);
  lanes.scrollLeft = 0;
}

function updateCard(card, stage, person) {
  card.dataset.status = stage;
  card.dataset.owner = person;
  const name = owner.querySelector(`[value="${person}"]`);
  const avatar = card.querySelector('.task-owner');
  avatar.firstElementChild.textContent = name.text[0];
  avatar.lastElementChild.textContent = name.text.split(' ')[0];
  card.querySelector('.task-state').textContent = status.querySelector(`[value="${stage}"]`).text;
  placeCard(card);
}

function openTask(card) {
  dialog.querySelector('bdi').textContent = card.querySelector('.task-key').textContent;
  dialog.querySelector('h3').textContent = card.querySelector('.task-name').textContent;
  status.value = card.dataset.status;
  owner.value = card.dataset.owner;
  dialog.returnValue = '';
  dialog.showModal();
  dialog.addEventListener('close', () => {
    if (dialog.returnValue !== 'apply') return;
    updateCard(card, status.value, owner.value);
    refreshGroups();
    card.focus({ preventScroll: true });
    card.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, { once: true });
}

preview.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.hasAttribute('data-close-task')) dialog.close();
  if (button.matches('.task-card')) openTask(button);
  if (button.dataset.viewChoice) changeView(button.dataset.viewChoice);
  if (button === reset) {
    cards.forEach((card, i) => updateCard(card, initial[i].status, initial[i].owner));
    refreshGroups();
    lanes.scrollLeft = 0;
  }
});

let dragged;
lanes.addEventListener('dragstart', event => {
  if (preview.dataset.view !== 'board') return event.preventDefault();
  dragged = event.target.closest('.task-card');
  if (!dragged) return;
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', dragged.querySelector('.task-key').textContent);
});
lanes.addEventListener('dragover', event => {
  const target = event.target.closest('.task-lane');
  if (!target || !dragged) return;
  event.preventDefault();
  for (const lane of lanes.children) lane.classList.toggle('drop-target', lane === target);
});
function endDrag() {
  dragged = null;
  for (const lane of lanes.children) lane.classList.remove('drop-target');
}
lanes.addEventListener('dragend', endDrag);
lanes.addEventListener('drop', event => {
  const target = event.target.closest('.task-lane');
  if (!target || !dragged) return;
  event.preventDefault();
  updateCard(dragged, target.dataset.stage, dragged.dataset.owner);
  refreshGroups();
  endDrag();
});
refreshGroups();
