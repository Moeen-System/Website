const content = document.querySelector('[data-product-content]');
function enableCopy() {
  if (!navigator.clipboard?.writeText) return;
  for (const button of content.querySelectorAll('[data-team-copy]')) button.hidden = false;
}
enableCopy();
new MutationObserver(enableCopy).observe(content, { childList: true });

function checklistText(group) {
  const lines = [...group.querySelectorAll('label')].map(label => {
    const checked = label.querySelector('input').checked;
    return `- [${checked ? 'x' : ' '}] ${label.textContent}`;
  });
  return [group.querySelector('h3').textContent, ...lines].join('\n');
}

content.addEventListener('click', async event => {
  const button = event.target.closest('[data-team-copy]');
  if (!button || button.disabled) return;
  const checklist = button.dataset.teamCopy === 'checklist';
  const source = button.parentElement.querySelector(checklist ? '[role="group"]' : 'blockquote');
  const label = button.querySelector('span');
  const original = label.textContent;
  const ar = document.documentElement.lang === 'ar';
  button.disabled = true;
  try {
    await navigator.clipboard.writeText(checklist ? checklistText(source) : source.textContent);
    label.textContent = ar ? 'تم النسخ' : 'Copied';
  } catch {
    window.getSelection()?.selectAllChildren(source);
    label.textContent = ar ? 'انسخ النص المحدّد' : 'Copy the selected text';
  }
  setTimeout(() => {
    label.textContent = original;
    button.disabled = false;
  }, 2000);
});
