function initSearch() {
  if (document.getElementById('srch-style')) return;

  const aside = $('aside');
  if (!aside) return;

  const style = document.createElement('style');
  style.id = 'srch-style';
  style.textContent = [
    '.srch-wrap{margin:10px 0 6px}',
    '.srch-box{position:relative;display:flex;align-items:center}',
    '.srch-input{width:100%;border:1px solid var(--line);background:#fff;color:var(--ink);border-radius:8px;padding:8px 28px 8px 10px;font:14px "Segoe UI",system-ui,sans-serif;outline:none}',
    '.srch-input:focus{border-color:var(--ink)}',
    '.srch-clear{position:absolute;right:6px;border:0;background:transparent;color:var(--mute);cursor:pointer;font:15px "Segoe UI",system-ui,sans-serif;padding:2px 6px;display:none}',
    '.srch-clear.srch-show{display:block}',
    '.srch-count{font:12px "Segoe UI",system-ui,sans-serif;color:var(--mute);margin:6px 2px}',
    '.srch-list{max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:5px}',
    '.srch-item{display:flex;flex-direction:column;gap:2px;width:100%;text-align:left;border:1px solid var(--line);background:#fff;padding:8px 10px;border-radius:8px;cursor:pointer;color:var(--ink);font:13.5px "Segoe UI",system-ui,sans-serif}',
    '.srch-item:hover{border-color:var(--ink)}',
    '.srch-head{display:flex;align-items:center;gap:7px;min-width:0}',
    '.srch-dot{width:10px;height:10px;border-radius:50%;flex:none}',
    '.srch-name{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.srch-floor{margin-left:auto;font-size:11.5px;color:var(--mute);white-space:nowrap;flex:none}',
    '.srch-title{font:italic 13px Georgia,serif;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-left:17px}',
    '.srch-snip{font:12.5px/1.4 Georgia,serif;color:var(--mute);padding-left:17px;margin-top:2px}',
    '.srch-snip mark{background:#e9dec5;color:var(--ink);padding:0 2px;border-radius:2px}',
    '.srch-mob-btn{display:none}',
    '.srch-overlay{display:none;position:fixed;inset:0;z-index:35;background:var(--paper);flex-direction:column;padding:12px}',
    '.srch-overlay.srch-open{display:flex}',
    '.srch-ov-top{display:flex;align-items:center;gap:8px;margin-bottom:4px}',
    '.srch-ov-top .srch-box{flex:1}',
    '.srch-ov-close{border:1px solid var(--line);background:#fff;color:var(--ink);border-radius:8px;padding:8px 12px;font:14px "Segoe UI",system-ui,sans-serif;cursor:pointer;flex:none}',
    '.srch-overlay .srch-list{max-height:none;flex:1;overflow-y:auto;padding-bottom:16px}',
    '@media(max-width:1000px){',
    '  .srch-wrap{display:none}',
    '  .srch-mob-btn{display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--line);background:#fff;color:var(--ink);padding:8px 12px;border-radius:8px;font:14px "Segoe UI",system-ui,sans-serif;cursor:pointer;flex:none;white-space:nowrap}',
    '}'
  ].join('\n');
  document.head.appendChild(style);

  function norm(s) {
    return String(s || '')
      .toLocaleLowerCase('tr')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\u0131/g, 'i');
  }

  function floorLabels(w) {
    const out = [];
    (w.points || []).forEach(p => {
      const f = FLOORS.find(x => x.id === p.floor);
      const lbl = f ? f.label : p.floor;
      if (lbl && out.indexOf(lbl) === -1) out.push(lbl);
    });
    return out.join(', ');
  }

  function buildSnippet(poem, terms) {
    if (!poem || !terms.length) return '';
    const lines = String(poem).split(/\r?\n/);
    let bestLine = '';
    for (let i = 0; i < lines.length; i++) {
      const trimmed = lines[i].trim();
      if (!trimmed) continue;
      const nLine = norm(trimmed);
      if (terms.some(t => nLine.indexOf(t) !== -1)) {
        bestLine = trimmed;
        break;
      }
    }
    if (!bestLine) return '';

    let nStr = '';
    const map = [];
    for (let i = 0; i < bestLine.length; i++) {
      const nc = norm(bestLine[i]);
      for (let k = 0; k < nc.length; k++) {
        nStr += nc[k];
        map.push(i);
      }
    }

    const ranges = [];
    terms.forEach(t => {
      if (!t) return;
      let pos = 0;
      while (pos < nStr.length) {
        const idx = nStr.indexOf(t, pos);
        if (idx === -1) break;
        const oStart = map[idx];
        let oEnd = map[idx + t.length - 1] + 1;
        while (oEnd < bestLine.length && /[\u0300-\u036f]/.test(bestLine[oEnd])) oEnd++;
        ranges.push([oStart, oEnd]);
        pos = idx + t.length;
      }
    });
    if (!ranges.length) return '';

    ranges.sort((a, b) => a[0] - b[0]);
    const merged = [ranges[0].slice()];
    for (let i = 1; i < ranges.length; i++) {
      const prev = merged[merged.length - 1];
      if (ranges[i][0] <= prev[1]) {
        if (ranges[i][1] > prev[1]) prev[1] = ranges[i][1];
      } else {
        merged.push(ranges[i].slice());
      }
    }

    let wStart = 0;
    let wEnd = bestLine.length;
    let pre = '';
    let suf = '';
    if (bestLine.length > 60) {
      const first = merged[0];
      const maxChars = 58;
      wStart = Math.max(0, first[0] - 18);
      if (wStart + maxChars > bestLine.length) {
        wStart = Math.max(0, bestLine.length - maxChars);
      }
      wEnd = Math.min(bestLine.length, wStart + maxChars);
      if (wStart > 0) pre = '…';
      if (wEnd < bestLine.length) suf = '…';
    }

    let html = pre;
    let cur = wStart;
    merged.forEach(r => {
      const s = Math.max(r[0], wStart);
      const e = Math.min(r[1], wEnd);
      if (e <= s) return;
      if (s > cur) html += esc(bestLine.slice(cur, s));
      html += '<mark>' + esc(bestLine.slice(s, e)) + '</mark>';
      cur = e;
    });
    if (cur < wEnd) html += esc(bestLine.slice(cur, wEnd));
    html += suf;
    return html;
  }

  function findMatches(query) {
    const terms = norm(query).trim().split(/\s+/).filter(Boolean);
    const list = all().slice().sort((a, b) =>
      String(displayName(a) || '').localeCompare(String(displayName(b) || ''), 'tr')
    );
    if (!terms.length) {
      return list.map(w => ({ w: w, snip: '' }));
    }
    const out = [];
    list.forEach(w => {
      const hay = norm([
        displayName(w),
        w.title || '',
        w.poem || '',
        w.place || '',
        (w.tags || []).join(' ')
      ].join(' '));
      if (terms.every(t => hay.indexOf(t) !== -1)) {
        out.push({ w: w, snip: buildSnippet(w.poem, terms) });
      }
    });
    return out;
  }

  function renderResults(query, countEl, listEl) {
    const matches = findMatches(query);
    countEl.textContent = matches.length ? (matches.length + ' sonuç') : 'Eşleşme yok';
    listEl.innerHTML = matches.map(item => {
      const w = item.w;
      const name = esc(displayName(w));
      const title = esc(w.title || '');
      const fl = esc(floorLabels(w));
      const dotColor = esc(w.color || '#6f685d');
      return '<button type="button" class="srch-item" data-srch-id="' + esc(w.id) + '">' +
        '<span class="srch-head">' +
          '<i class="srch-dot" style="background:' + dotColor + '"></i>' +
          '<span class="srch-name">' + name + '</span>' +
          '<span class="srch-floor">' + fl + '</span>' +
        '</span>' +
        (title ? '<span class="srch-title">' + title + '</span>' : '') +
        (item.snip ? '<span class="srch-snip">' + item.snip + '</span>' : '') +
      '</button>';
    }).join('');
  }

  let anchor = null;
  const headings = aside.querySelectorAll('h3');
  for (let i = 0; i < headings.length; i++) {
    if (headings[i].textContent.trim() === 'Üretimler') {
      anchor = headings[i];
      break;
    }
  }
  if (!anchor) anchor = $('#who');

  const wrap = document.createElement('div');
  wrap.className = 'srch-wrap';
  wrap.innerHTML =
    '<h3>Ara</h3>' +
    '<div class="srch-box">' +
      '<input type="search" class="srch-input" placeholder="İsim, şiir, yer, etiket…" aria-label="Ara">' +
      '<button type="button" class="srch-clear" aria-label="Temizle">✕</button>' +
    '</div>' +
    '<div class="srch-count"></div>' +
    '<div class="srch-list"></div>';

  const mobBtn = document.createElement('button');
  mobBtn.type = 'button';
  mobBtn.className = 'srch-mob-btn';
  mobBtn.textContent = 'Ara';

  if (anchor && anchor.parentNode === aside) {
    aside.insertBefore(wrap, anchor);
    aside.insertBefore(mobBtn, anchor);
  } else {
    aside.appendChild(wrap);
    aside.appendChild(mobBtn);
  }

  const overlay = document.createElement('div');
  overlay.className = 'srch-overlay';
  overlay.innerHTML =
    '<div class="srch-ov-top">' +
      '<div class="srch-box">' +
        '<input type="search" class="srch-input" placeholder="İsim, şiir, yer, etiket…" aria-label="Ara">' +
        '<button type="button" class="srch-clear" aria-label="Temizle">✕</button>' +
      '</div>' +
      '<button type="button" class="srch-ov-close">Kapat</button>' +
    '</div>' +
    '<div class="srch-count"></div>' +
    '<div class="srch-list"></div>';
  document.body.appendChild(overlay);

  const dInput = wrap.querySelector('.srch-input');
  const dClear = wrap.querySelector('.srch-clear');
  const dCount = wrap.querySelector('.srch-count');
  const dList = wrap.querySelector('.srch-list');

  const mInput = overlay.querySelector('.srch-input');
  const mClear = overlay.querySelector('.srch-clear');
  const mCount = overlay.querySelector('.srch-count');
  const mList = overlay.querySelector('.srch-list');
  const mClose = overlay.querySelector('.srch-ov-close');

  function sync(val) {
    if (dInput.value !== val) dInput.value = val;
    if (mInput.value !== val) mInput.value = val;
    dClear.classList.toggle('srch-show', val.length > 0);
    mClear.classList.toggle('srch-show', val.length > 0);
    renderResults(val, dCount, dList);
    renderResults(val, mCount, mList);
  }

  dInput.addEventListener('input', () => sync(dInput.value));
  mInput.addEventListener('input', () => sync(mInput.value));

  dClear.addEventListener('click', () => {
    sync('');
    dInput.focus();
  });
  mClear.addEventListener('click', () => {
    sync('');
    mInput.focus();
  });

  dList.addEventListener('click', e => {
    const btn = e.target.closest('.srch-item');
    if (btn) show(btn.dataset.srchId);
  });

  function closeOverlay() {
    overlay.classList.remove('srch-open');
  }

  mList.addEventListener('click', e => {
    const btn = e.target.closest('.srch-item');
    if (!btn) return;
    closeOverlay();
    show(btn.dataset.srchId);
  });

  mobBtn.addEventListener('click', () => {
    sync(mInput.value);
    overlay.classList.add('srch-open');
    mInput.focus();
  });

  mClose.addEventListener('click', closeOverlay);

  overlay.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      closeOverlay();
    }
  });

  sync('');
}
