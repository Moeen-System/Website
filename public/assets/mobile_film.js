// Keep the films off the network until requested. The links also work without JS.
document.addEventListener('click', event => {
  const link = event.target.closest('a[data-film]');
  if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const dialog = document.querySelector('.mob-film');
  if (!dialog?.showModal) return;
  event.preventDefault();
  const film = dialog.querySelector('video');
  dialog.querySelector('strong').textContent = link.dataset.film;
  film.poster = link.dataset.cover;
  film.src = link.href;
  dialog.showModal();
  film.play().catch(() => { /* Native controls remain available if playback is restricted. */ });
  dialog.onclick = e => {
    if (e.target === dialog || e.target.closest('button')) dialog.close();
  };
  dialog.onclose = () => {
    film.pause();
    film.removeAttribute('src');
    film.load();
  };
});
