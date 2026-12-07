(() => {
  const root = document.documentElement;
  const feature = document.querySelector('.feature');
  const portrait = feature.querySelector('.feature-still');
  const video = feature.querySelector('video');
  const filmButton = feature.querySelector('.film-button');
  const filmError = feature.querySelector('.film-error');
  const toggle = document.querySelector('.motion-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 741px) and (hover: hover) and (pointer: fine)');
  const library = document.querySelector('.library');
  const shelf = library.querySelector('.posters');
  const rotationToggle = library.querySelector('.rotation-toggle');
  const posters = [...shelf.querySelectorAll('.poster')];
  const gameIds = posters.map(poster => poster.getAttribute('aria-controls'));
  const rotationInterval = 12_000;
  let selected = gameIds[0];
  let rotationRequested = true;
  let shelfVisible = !('IntersectionObserver' in window);
  let hoveringGames = false;
  let rotationTimer;
  let userPaused = false;
  let lava;
  let loadingLava = false;
  let failedLava = false;
  let reveal;
  let opening = false;
  let playPending = false;

  try { userPaused = localStorage.getItem('coldwet-motion') === 'off'; } catch { /* Storage is optional. */ }
  const motionEnabled = () => !reduced.matches && !userPaused;
  const shouldRunLava = () => motionEnabled() && desktop.matches && selected === 'project-ysiitu';

  async function updateLava() {
    if (lava) { lava.setEnabled(shouldRunLava()); return; }
    if (!shouldRunLava() || loadingLava || failedLava) return;
    loadingLava = true;
    try {
      const { createLavaFields } = await import('./lava.mjs?v=textures-1');
      if (shouldRunLava()) {
        lava = createLavaFields();
        lava.setEnabled(true);
      }
    } catch { failedLava = true; } // The project has a local still behind its canvas.
    finally { loadingLava = false; }
  }

  function showProject(id) {
    selected = id;
    for (const poster of posters) {
      const panel = document.getElementById(poster.getAttribute('aria-controls'));
      const open = panel.id === selected;
      panel.hidden = !open;
      poster.setAttribute('aria-expanded', String(open));
    }
    void updateLava();
  }

  function scheduleRotation() {
    clearTimeout(rotationTimer);
    rotationToggle.hidden = !motionEnabled();
    rotationToggle.setAttribute('aria-pressed', String(rotationRequested && motionEnabled()));
    if (!rotationRequested || !motionEnabled() || !shelfVisible || hoveringGames || document.hidden) return;
    rotationTimer = setTimeout(() => {
      // Keep the frame steady while rotating between differently sized game cards.
      const currentPanel = document.getElementById(selected);
      if (currentPanel) library.style.setProperty('--detail-floor', currentPanel.offsetHeight + 'px');
      showProject(gameIds[(gameIds.indexOf(selected) + 1) % gameIds.length]);
      scheduleRotation();
    }, rotationInterval);
  }

  function stopRotation() {
    rotationRequested = false;
    scheduleRotation();
  }

  rotationToggle.addEventListener('click', () => {
    rotationRequested = !rotationRequested;
    if (rotationRequested && !selected) showProject(gameIds[0]);
    scheduleRotation();
  });
  for (const area of [shelf, ...library.querySelectorAll('.detail')]) {
    area.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      hoveringGames = true;
      scheduleRotation();
    });
    area.addEventListener('pointerleave', event => {
      if (event.pointerType === 'touch') return;
      hoveringGames = false;
      scheduleRotation();
    });
  }
  library.addEventListener('focusin', event => {
    if (event.target !== rotationToggle) stopRotation();
  });
  library.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' && event.target.closest('.detail')) stopRotation();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      shelfVisible = entry.intersectionRatio >= .5;
      scheduleRotation();
    }, { threshold: .5 }).observe(shelf);
  }
  document.addEventListener('visibilitychange', scheduleRotation);
  window.addEventListener('resize', () => library.style.removeProperty('--detail-floor'));

  function chooseProject(id) {
    stopRotation();
    library.style.removeProperty('--detail-floor');
    showProject(id);
  }

  function followFragment() {
    const target = document.getElementById(location.hash.slice(1));
    const panel = target?.closest('.detail');
    if (panel) {
      chooseProject(panel.id);
      panel.scrollIntoView({ block: 'nearest' });
    } else {
      if (history.state?.gamesCollapsed) chooseProject(null);
      else showProject(gameIds[0]);
      target?.scrollIntoView({ block: 'start' });
    }
  }

  for (const poster of posters) {
    poster.addEventListener('click', () => {
      const id = poster.getAttribute('aria-controls');
      chooseProject(id === selected ? null : id);
      history.pushState(selected ? null : { gamesCollapsed: true }, '', '#' + (selected || 'work'));
      if (selected) document.getElementById(id).scrollIntoView({ block: 'nearest' });
    });
  }
  feature.querySelector('h2 a').addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const panel = document.getElementById('project-cat-mafia');
    chooseProject(panel.id);
    panel.focus({ preventScroll: true });
  });
  library.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !selected) return;
    const poster = posters.find(item => item.getAttribute('aria-controls') === selected);
    chooseProject(null);
    history.replaceState({ gamesCollapsed: true }, '', '#work');
    poster.focus();
  });
  window.addEventListener('hashchange', followFragment);

  function setFilmLabel(state) {
    filmButton.dataset.state = state;
    for (const label of filmButton.querySelectorAll('[data-film-label]')) {
      label.hidden = label.dataset.filmLabel !== state;
    }
  }
  function showFilm(visible) {
    feature.dataset.showFilm = String(visible);
    portrait.setAttribute('aria-hidden', String(visible));
    video.setAttribute('aria-hidden', String(!visible));
  }
  function resetPointer() {
    portrait.style.removeProperty('--shift-x');
    portrait.style.removeProperty('--shift-y');
  }
  function filmUnavailable() {
    reveal?.cancel();
    showFilm(false);
    filmError.hidden = false;
    setFilmLabel('preview');
  }

  filmButton.addEventListener('click', async () => {
    if (!video.paused && !video.ended) { video.pause(); return; }
    if (playPending) return;
    playPending = true;
    filmError.hidden = true;
    opening = feature.dataset.showFilm !== 'true' || video.ended;
    try {
      if (!video.hasAttribute('src') || video.error) video.src = video.dataset.src;
      if (video.ended) video.currentTime = 0;
      await video.play();
    } catch (error) {
      if (error.name !== 'AbortError') filmUnavailable();
    } finally { playPending = false; }
  });
  video.addEventListener('playing', () => {
    showFilm(true);
    setFilmLabel('pause');
    if (opening && motionEnabled() && video.animate) {
      reveal?.cancel();
      reveal = video.animate([
        { clipPath: 'circle(0% at 63% 62%)' },
        { clipPath: 'circle(120% at 63% 62%)' },
      ], { duration: 610, easing: 'cubic-bezier(.3,.02,.2,1)' });
    }
    opening = false;
  });
  video.addEventListener('pause', () => setFilmLabel('preview'));
  video.addEventListener('ended', () => {
    showFilm(false);
    resetPointer();
    setFilmLabel('preview');
  });
  video.addEventListener('error', filmUnavailable);
  document.addEventListener('visibilitychange', () => { if (document.hidden) video.pause(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) video.pause(); }).observe(feature);
  }
  feature.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !desktop.matches || !motionEnabled() || feature.dataset.showFilm === 'true') return;
    const bounds = feature.getBoundingClientRect();
    portrait.style.setProperty('--shift-x', ((event.clientX - bounds.left) / bounds.width - .5) * 14 + 'px');
    portrait.style.setProperty('--shift-y', ((event.clientY - bounds.top) / bounds.height - .5) * 10 + 'px');
  });
  feature.addEventListener('pointerleave', resetPointer);

  function applyMotion() {
    const enabled = motionEnabled();
    root.dataset.motion = enabled ? 'on' : 'off';
    toggle.hidden = false;
    toggle.disabled = reduced.matches;
    toggle.setAttribute('aria-pressed', String(enabled));
    if (!enabled) { reveal?.cancel(); resetPointer(); }
    void updateLava();
    scheduleRotation();
  }
  toggle.addEventListener('click', () => {
    userPaused = !userPaused;
    try { localStorage.setItem('coldwet-motion', userPaused ? 'off' : 'on'); } catch { /* Optional. */ }
    applyMotion();
  });
  reduced.addEventListener('change', applyMotion);
  desktop.addEventListener('change', applyMotion);
  applyMotion();
  if (location.hash) followFragment();
})();
