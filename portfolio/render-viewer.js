(() => {
  const viewer = document.querySelector('.render-viewer');
  if (typeof viewer?.showModal !== 'function') return;

  const links = [...document.querySelectorAll('.render-gallery .render-link')];
  const image = viewer.querySelector('.viewer-image');
  const title = viewer.querySelector('#viewer-title');
  const description = viewer.querySelector('.viewer-description');
  let current = 0;

  function show(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    const labelId = link.closest('[aria-labelledby]').getAttribute('aria-labelledby');
    title.textContent = document.getElementById(labelId).textContent;
    description.textContent = link.querySelector('img').alt;
    image.src = link.href;
  }

  links.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(index);
      viewer.showModal();
    });
  });

  viewer.querySelector('.viewer-prev').addEventListener('click', () => show(current - 1));
  viewer.querySelector('.viewer-next').addEventListener('click', () => show(current + 1));
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const bounds = viewer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
  });
})();
