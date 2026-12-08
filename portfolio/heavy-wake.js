(() => {
  const section = document.querySelector('.wake-art');
  if (!section) return;

  const button = section.querySelector('.wake-toggle');
  const loops = [...section.querySelectorAll('img[data-loop]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches;
  try {
    paused ||= localStorage.getItem('coldwet-motion') === 'off';
  } catch { /* Still usable without storage. */ }

  for (const image of loops) image.dataset.still = image.getAttribute('src');

  function update() {
    for (const image of loops) {
      image.src = paused ? image.dataset.still : image.dataset.loop;
    }
    button.querySelector('.wake-play').hidden = !paused;
    button.querySelector('.wake-pause').hidden = paused;
  }

  button.addEventListener('click', () => {
    paused = !paused;
    update();
  });
  reduced.addEventListener('change', event => {
    if (event.matches) {
      paused = true;
      update();
    }
  });
  update();
  button.hidden = false;
})();
