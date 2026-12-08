(() => {
  const viewer = document.querySelector('.render-viewer');
  if (typeof viewer?.showModal !== 'function') return;

  const galleries = document.querySelectorAll('[data-image-gallery]');
  const image = viewer.querySelector('.viewer-image');
  const title = viewer.querySelector('#viewer-title');
  const position = viewer.querySelector('.viewer-position');
  const numbers = new Intl.NumberFormat(document.documentElement.lang);
  let current = 0;
  let links = [];

  function show(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    const labelId = link.closest('[aria-labelledby]').getAttribute('aria-labelledby');
    title.textContent = link.getAttribute('aria-label') || document.getElementById(labelId).textContent;
    image.alt = link.querySelector('img')?.alt || '';
    image.src = link.href;
    position.textContent = position.dataset.format
      .replace('{current}', numbers.format(current + 1))
      .replace('{total}', numbers.format(links.length));
  }

  galleries.forEach(gallery => {
    const items = [...gallery.querySelectorAll('.render-link')];
    items.forEach((link, index) => {
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', event => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        links = items;
        viewer.querySelector('.viewer-footer').hidden = links.length === 1;
        viewer.dataset.matte = gallery.dataset.imageGallery;
        show(index);
        viewer.showModal();
      });
    });
  });

  viewer.querySelector('.viewer-prev').addEventListener('click', () => show(current - 1));
  viewer.querySelector('.viewer-next').addEventListener('click', () => show(current + 1));
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('keydown', event => {
    if (links.length < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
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
