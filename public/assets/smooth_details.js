// Every <details> on the site (status groups, the phone menu, FAQ, changelog and pricing sections)
// opens and closes with a short height animation instead of snapping. A second click during the
// animation reverses it. Readers who ask for reduced motion keep the instant behaviour.
const still = matchMedia('(prefers-reduced-motion: reduce)');
const running = new WeakMap();
const EASE = 'cubic-bezier(.2, .7, .2, 1)';

function closedHeight(details, summary) {
  const style = getComputedStyle(details);
  return summary.offsetHeight + parseFloat(style.paddingBlockStart) + parseFloat(style.paddingBlockEnd)
    + parseFloat(style.borderBlockStartWidth) + parseFloat(style.borderBlockEndWidth);
}

function animate(details, summary) {
  const previous = running.get(details);
  const opening = previous ? previous.closing : !details.open;
  const start = details.getBoundingClientRect().height;
  previous?.animation.cancel();
  details.style.overflow = 'hidden';
  if (opening) details.open = true;
  const end = opening ? (details.style.height = '', details.getBoundingClientRect().height) : closedHeight(details, summary);
  const duration = Math.min(360, Math.max(180, Math.abs(end - start) * 0.9));
  const animation = details.animate({ height: [`${start}px`, `${end}px`] }, { duration, easing: EASE });
  running.set(details, { animation, closing: !opening });
  animation.onfinish = () => {
    running.delete(details);
    if (!opening) details.open = false;
    details.style.overflow = '';
  };
  animation.oncancel = () => { if (running.get(details)?.animation === animation) running.delete(details); };
}

document.addEventListener('click', event => {
  const summary = event.target.closest?.('summary');
  const details = summary?.parentElement;
  if (!details || details.tagName !== 'DETAILS' || details.querySelector(':scope > summary') !== summary) return;
  // A collapsible with its own animation (the home page FAQ) has already handled the click.
  if (event.defaultPrevented || still.matches || event.target.closest('a, button, input, select, textarea')) return;
  event.preventDefault();
  animate(details, summary);
});
