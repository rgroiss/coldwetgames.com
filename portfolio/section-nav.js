(() => {
  const bar = document.querySelector('.folio-bar');
  const chapters = [...bar.querySelectorAll('nav a')].map(link => ({
    link,
    section: document.getElementById(link.hash.slice(1)),
  }));
  let barHeight = 0;
  let scheduled = false;

  function updateChapter() {
    scheduled = false;
    const readingLine = barHeight + window.innerHeight * .2;
    let active;
    for (const chapter of chapters) {
      if (chapter.section.getBoundingClientRect().top > readingLine) break;
      active = chapter;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
      active = chapters[chapters.length - 1];
    }
    for (const chapter of chapters) {
      if (chapter === active) chapter.link.setAttribute('aria-current', 'location');
      else chapter.link.removeAttribute('aria-current');
    }
  }

  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateChapter);
  }

  function measureBar() {
    barHeight = bar.offsetHeight;
    document.documentElement.style.setProperty('--bar-height', barHeight + 'px');
    scheduleUpdate();
  }

  measureBar();
  if ('ResizeObserver' in window) new ResizeObserver(measureBar).observe(bar);
  window.addEventListener('resize', measureBar);
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('pageshow', scheduleUpdate);
})();
