function initTour() {
  if (document.querySelector('.tur-start')) return;

  const aside = $('aside');
  if (!aside) return;

  const startBtn = document.createElement('button');
  startBtn.type = 'button';
  startBtn.className = 'tur-start';
  startBtn.textContent = 'Turu başlat';

  const floorsEl = $('#floors');
  if (floorsEl && floorsEl.parentNode === aside) {
    aside.insertBefore(startBtn, floorsEl.nextSibling);
  } else {
    aside.insertBefore(startBtn, aside.firstChild);
  }

  let order = [];
  let idx = 0;
  let bar = null;
  let infoEl = null;
  let autoBtn = null;
  let autoTimer = null;
  let active = false;

  const FLOOR_ORDER = { B: 0, Z: 1, kat1: 2, kat2: 3 };

  function floorRank(fl) {
    if (Object.prototype.hasOwnProperty.call(FLOOR_ORDER, fl)) {
      return FLOOR_ORDER[fl];
    }
    const i = FLOORS.findIndex(f => f.id === fl);
    return i >= 0 ? 10 + i : 999;
  }

  function buildOrder() {
    return all().slice().sort((a, b) => {
      const pa = (a.points && a.points[0]) || { floor: '', x: 0 };
      const pb = (b.points && b.points[0]) || { floor: '', x: 0 };
      const fr = floorRank(pa.floor) - floorRank(pb.floor);
      if (fr !== 0) return fr;
      const dx = (Number(pa.x) || 0) - (Number(pb.x) || 0);
      if (dx !== 0) return dx;
      return String(displayName(a) || '').localeCompare(String(displayName(b) || ''), 'tr');
    });
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
    if (autoBtn) {
      autoBtn.classList.remove('tur-on');
      autoBtn.setAttribute('aria-pressed', 'false');
    }
  }

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(() => {
      if (active) next(true);
    }, 12000);
    if (autoBtn) {
      autoBtn.classList.add('tur-on');
      autoBtn.setAttribute('aria-pressed', 'true');
    }
  }

  function toggleAuto() {
    if (autoTimer) stopAuto();
    else startAuto();
  }

  function resetAutoIfOn() {
    if (autoTimer) startAuto();
  }

  function go(i, fromAuto) {
    if (!order.length) return;
    idx = ((i % order.length) + order.length) % order.length;
    const w = order[idx];
    if (infoEl) {
      infoEl.textContent = (idx + 1) + ' / ' + order.length + ' · ' + String(displayName(w) || '');
    }
    show(w.id);
    if (!fromAuto) resetAutoIfOn();
  }

  function next(fromAuto) {
    go(idx + 1, fromAuto);
  }

  function prev() {
    go(idx - 1, false);
  }

  function onKey(e) {
    if (!active) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      next(false);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'Home') {
      e.preventDefault();
      go(0, false);
    } else if (e.key === 'End') {
      e.preventDefault();
      go(order.length - 1, false);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      stop();
    }
  }

  function stop() {
    if (!active) return;
    active = false;
    stopAuto();
    document.removeEventListener('keydown', onKey);
    document.body.classList.remove('tur-active');
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
    bar = null;
    infoEl = null;
    autoBtn = null;
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        const p = document.exitFullscreen();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    } catch (e) {}
    document.querySelectorAll('#panel video').forEach(v => v.pause());
  }

  function start() {
    order = buildOrder();
    if (!order.length) return;
    if (active) stop();

    active = true;
    try {
      const el = document.documentElement;
      if (el.requestFullscreen) {
        const p = el.requestFullscreen();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    } catch (e) {}

    bar = document.createElement('div');
    bar.className = 'tur-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Tur denetimleri');

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'tur-btn';
    prevBtn.textContent = 'Önceki';
    prevBtn.addEventListener('click', prev);

    infoEl = document.createElement('div');
    infoEl.className = 'tur-info';

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'tur-btn';
    nextBtn.textContent = 'Sonraki';
    nextBtn.addEventListener('click', () => next(false));

    autoBtn = document.createElement('button');
    autoBtn.type = 'button';
    autoBtn.className = 'tur-btn';
    autoBtn.textContent = 'Otomatik';
    autoBtn.setAttribute('aria-pressed', 'false');
    autoBtn.addEventListener('click', toggleAuto);

    const exitBtn = document.createElement('button');
    exitBtn.type = 'button';
    exitBtn.className = 'tur-btn tur-exit';
    exitBtn.textContent = 'Çık';
    exitBtn.addEventListener('click', stop);

    bar.appendChild(prevBtn);
    bar.appendChild(infoEl);
    bar.appendChild(nextBtn);
    bar.appendChild(autoBtn);
    bar.appendChild(exitBtn);

    document.body.appendChild(bar);
    document.body.classList.add('tur-active');
    document.addEventListener('keydown', onKey);
    go(0, false);
  }

  startBtn.addEventListener('click', start);
}
