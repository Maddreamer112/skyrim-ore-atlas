// ═══════════════════════════════════════════════════════
// SKYRIM ORE ATLAS — ENGINE
// ═══════════════════════════════════════════════════════

(function () {
  'use strict';

  // ── STATE ──────────────────────────────────────────────
  let scale = 1, offX = 0, offY = 0;
  let imgW = 0, imgH = 0;
  let dragging = false, lastX = 0, lastY = 0;
  let selectedId = null;
  let activeTypes = new Set(Object.keys(ORES));

  // ── DOM REFS ───────────────────────────────────────────
  const mapwrap  = document.getElementById('mapwrap');
  const canvas   = document.getElementById('mapcanvas');
  const mapimg   = document.getElementById('mapimg');
  const svg      = document.getElementById('markersvg');
  const tooltip  = document.getElementById('tooltip');
  const ttName   = document.getElementById('tt-name');
  const ttMeta   = document.getElementById('tt-meta');
  const detail   = document.getElementById('detail');
  const summary  = document.getElementById('summary');
  const loclist  = document.getElementById('loclist');

  // ── TRANSFORM ─────────────────────────────────────────
  function applyTransform() {
    canvas.style.transform = `translate(${offX}px, ${offY}px) scale(${scale})`;
    renderMarkers();
  }

  function zoom(factor, cx, cy) {
    const ww = mapwrap.clientWidth;
    const wh = mapwrap.clientHeight;
    cx = cx ?? ww / 2;
    cy = cy ?? wh / 2;
    const newScale = Math.max(0.3, Math.min(12, scale * factor));
    offX = cx - (cx - offX) * (newScale / scale);
    offY = cy - (cy - offY) * (newScale / scale);
    scale = newScale;
    applyTransform();
  }

  function resetView() {
    if (!imgW) return;
    const ww = mapwrap.clientWidth;
    const wh = mapwrap.clientHeight;
    const fitScale = Math.min(ww / imgW, wh / imgH) * 0.97;
    scale = fitScale;
    offX = (ww - imgW * scale) / 2;
    offY = (wh - imgH * scale) / 2;
    applyTransform();
  }

  // expose to onclick attributes
  window.zoom = zoom;
  window.resetView = resetView;

  // ── MAP IMAGE LOAD ─────────────────────────────────────
  mapimg.addEventListener('load', () => {
    imgW = mapimg.naturalWidth;
    imgH = mapimg.naturalHeight;
    mapimg.style.width  = imgW + 'px';
    mapimg.style.height = imgH + 'px';
    svg.setAttribute('width',  imgW);
    svg.setAttribute('height', imgH);
    svg.style.width  = imgW + 'px';
    svg.style.height = imgH + 'px';
    setTimeout(resetView, 80);
  });

  mapimg.addEventListener('error', () => {
    console.warn('Map image failed to load. Ensure skyrim-map.jpg is in the same directory.');
    mapwrap.style.background = '#0a0c14';
    // Still init with fallback dimensions
    imgW = 1920; imgH = 1140;
    mapimg.style.width  = imgW + 'px';
    mapimg.style.height = imgH + 'px';
    svg.setAttribute('width',  imgW);
    svg.setAttribute('height', imgH);
    svg.style.width  = imgW + 'px';
    svg.style.height = imgH + 'px';
    setTimeout(resetView, 80);
  });

  // ── DRAG ──────────────────────────────────────────────
  mapwrap.addEventListener('mousedown', e => {
    if (e.button !== 0) return;
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });

  window.addEventListener('mouseup', () => { dragging = false; });

  window.addEventListener('mousemove', e => {
    if (!dragging) return;
    offX += e.clientX - lastX;
    offY += e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    applyTransform();
  });

  // Touch support
  let touchStartDist = 0, touchStartScale = 1;

  mapwrap.addEventListener('touchstart', e => {
    if (e.touches.length === 1) {
      dragging = true;
      lastX = e.touches[0].clientX;
      lastY = e.touches[0].clientY;
    } else if (e.touches.length === 2) {
      dragging = false;
      touchStartDist = Math.hypot(
        e.touches[1].clientX - e.touches[0].clientX,
        e.touches[1].clientY - e.touches[0].clientY
      );
      touchStartScale = scale;
    }
  }, { passive: true });

  mapwrap.addEventListener('touchmove', e => {
    e.preventDefault();
    if (e.touches.length === 1 && dragging) {
      offX += e.touches[0].clientX - lastX;
      offY += e.touches[0].clientY - lastY;
      lastX = e.touches[0].clientX;
      lastY = e.touches[0].clientY;
      applyTransform();
    } else if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[1].clientX - e.touches[0].clientX,
        e.touches[1].clientY - e.touches[0].clientY
      );
      const newScale = Math.max(0.3, Math.min(12, touchStartScale * (dist / touchStartDist)));
      const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2;
      const rect = mapwrap.getBoundingClientRect();
      zoom(newScale / scale, cx - rect.left, cy - rect.top);
    }
  }, { passive: false });

  mapwrap.addEventListener('touchend', () => { dragging = false; });

  // ── SCROLL ZOOM ────────────────────────────────────────
  mapwrap.addEventListener('wheel', e => {
    e.preventDefault();
    const rect = mapwrap.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    zoom(e.deltaY < 0 ? 1.12 : 0.89, cx, cy);
  }, { passive: false });

  // ── CLICK DESELECT ─────────────────────────────────────
  mapwrap.addEventListener('click', e => {
    if (!e.target.closest('.marker')) {
      deselect();
    }
  });

  // ── MARKER RENDERING ───────────────────────────────────
  function renderMarkers() {
    if (!imgW) return;

    const visible = LOCATIONS.filter(l => activeTypes.has(l.type));
    let html = '';

    // City labels
    CITIES.forEach(c => {
      const cx = c.x * imgW;
      const cy = c.y * imgH;
      html += `
        <g>
          <circle cx="${cx}" cy="${cy}" r="5.5" fill="#120e08" stroke="#604828" stroke-width="1.2"/>
          <circle cx="${cx}" cy="${cy}" r="2.5" fill="#806040"/>
          <text x="${cx}" y="${cy - 9}" text-anchor="middle"
            fill="#7a6040" font-size="10" font-family="Cinzel,serif" letter-spacing="0.3"
            stroke="#040208" stroke-width="2" paint-order="stroke">${c.name}</text>
        </g>`;
    });

    // Ore markers
    visible.forEach(loc => {
      const ore = ORES[loc.type];
      const cx = loc.x * imgW;
      const cy = loc.y * imgH;
      const isSel = selectedId === loc.id;
      const r = isSel ? 9 : 7;

      html += `<g class="marker" data-id="${loc.id}" style="--c:${ore.color}">`;

      // Outer glow for selected
      if (isSel) {
        html += `<circle cx="${cx}" cy="${cy}" r="${r + 10}"
          fill="${ore.color}" opacity="0.10"/>`;
      }

      // Mine dashed ring
      if (loc.mine) {
        html += `<circle cx="${cx}" cy="${cy}" r="${r + 5}"
          fill="none" stroke="${ore.color}" stroke-width="0.9"
          stroke-dasharray="3.5,2.5" opacity="0.65"/>`;
      }

      // Main diamond
      html += `<rect
        x="${cx - r}" y="${cy - r}"
        width="${r * 2}" height="${r * 2}" rx="1"
        transform="rotate(45,${cx},${cy})"
        fill="${ore.color}" opacity="${isSel ? 1 : 0.88}"
        stroke="${isSel ? '#ffffff' : ore.color}"
        stroke-width="${isSel ? 1.8 : 0.6}"
        class="gem-diamond"/>`;

      // Inner shine dot
      html += `<circle cx="${cx - r * 0.22}" cy="${cy - r * 0.22}" r="${r * 0.22}"
        fill="white" opacity="${isSel ? 0.5 : 0.3}" pointer-events="none"/>`;

      // Vein count label (if 5+)
      if (loc.veins >= 5) {
        html += `<text
          x="${cx + r + 3}" y="${cy - r + 2}"
          fill="${ore.color}" font-size="9" font-weight="600"
          font-family="Cinzel,serif"
          stroke="#040208" stroke-width="2.5" paint-order="stroke">${loc.veins}</text>`;
      }

      html += `</g>`;
    });

    svg.innerHTML = html;

    // Attach events
    svg.querySelectorAll('.marker').forEach(el => {
      const id = parseInt(el.dataset.id);
      el.addEventListener('click', e => {
        e.stopPropagation();
        selectLoc(id);
      });
      el.addEventListener('mouseenter', e => showTooltip(e, id));
      el.addEventListener('mouseleave', () => hideTooltip());
    });
  }

  // ── TOOLTIP ────────────────────────────────────────────
  function showTooltip(e, id) {
    if (selectedId === id) return;
    const loc = LOCATIONS.find(l => l.id === id);
    if (!loc) return;
    const ore = ORES[loc.type];

    ttName.textContent = loc.name;
    ttName.style.color = ore.color;
    ttMeta.textContent = `${ore.label} • ${loc.veins} vein${loc.veins !== 1 ? 's' : ''}${loc.mine ? ' • ⛏ Mine' : ''}`;
    tooltip.style.borderColor = ore.color;
    tooltip.style.display = 'block';

    const rect = mapwrap.getBoundingClientRect();
    let tx = e.clientX - rect.left + 14;
    let ty = e.clientY - rect.top - 10;
    if (tx + 210 > rect.width)  tx -= 220;
    if (ty + 60  > rect.height) ty -= 55;
    tooltip.style.left = tx + 'px';
    tooltip.style.top  = ty + 'px';
  }

  function hideTooltip() {
    tooltip.style.display = 'none';
  }

  mapwrap.addEventListener('mouseleave', hideTooltip);

  // ── SELECTION ─────────────────────────────────────────
  function selectLoc(id) {
    selectedId = selectedId === id ? null : id;
    renderMarkers();
    updatePanel();
    updateLocList();
  }

  window.deselect = function () {
    selectedId = null;
    renderMarkers();
    updatePanel();
    updateLocList();
  };

  function getHold(loc) {
    return loc.hold || '—';
  }

  function updatePanel() {
    const loc = LOCATIONS.find(l => l.id === selectedId);

    if (loc) {
      const ore = ORES[loc.type];
      detail.style.display = 'block';
      summary.style.display = 'none';

      document.getElementById('d-name').innerHTML =
        `<div class="gem" style="background:${ore.color};box-shadow:0 0 8px ${ore.color}44"></div>
         <span style="color:${ore.color}">${loc.name}</span>`;

      document.getElementById('d-tags').innerHTML =
        `<span class="tag" style="background:${ore.bg};border-color:${ore.color};color:${ore.color}">
           ${ore.label.toUpperCase()}
         </span>
         <span class="tag" style="background:#111;border-color:#333;color:#888">
           ${loc.veins} VEIN${loc.veins !== 1 ? 'S' : ''}
         </span>
         ${loc.mine ? `<span class="tag" style="background:#1a0800;border-color:#c88020;color:#c88020">⛏ MINE</span>` : ''}`;

      document.getElementById('d-tip').textContent = loc.tip;

      document.getElementById('d-meta').innerHTML =
        `<div>Hold: <span>${getHold(loc)}</span></div>
         <div>Used for: <span>${ore.desc}</span></div>
         <div>Respawn: <span>${loc.mine
           ? '10 days (uncleared) / 30 days (cleared)'
           : '30 in-game days'}</span></div>`;
    } else {
      detail.style.display = 'none';
      summary.style.display = 'block';
    }
  }

  // ── LOC LIST ───────────────────────────────────────────
  function updateLocList() {
    const visible = LOCATIONS.filter(l => activeTypes.has(l.type));
    loclist.innerHTML = visible.map(loc => {
      const ore = ORES[loc.type];
      const isSel = selectedId === loc.id;
      return `<div class="loc-row${isSel ? ' sel' : ''}"
                   style="--c:${ore.color};border-left-color:${isSel ? ore.color : 'transparent'}"
                   data-id="${loc.id}">
        <div class="r-name" style="color:${ore.color}">${loc.name}</div>
        <div class="r-meta">${ore.label} • ${loc.veins}v${loc.mine ? ' • Mine' : ''} • ${getHold(loc)}</div>
      </div>`;
    }).join('');

    loclist.querySelectorAll('.loc-row').forEach(row => {
      row.addEventListener('click', () => selectLoc(parseInt(row.dataset.id)));
    });
  }

  // ── SUMMARY ROWS ──────────────────────────────────────
  function buildSummary() {
    const container = document.getElementById('sum-rows');
    container.innerHTML = Object.entries(ORES).map(([type, ore]) => {
      const locs   = LOCATIONS.filter(l => l.type === type);
      const mines  = locs.filter(l => l.mine).length;
      const veins  = locs.reduce((s, l) => s + l.veins, 0);
      const active = activeTypes.has(type);
      return `<div class="sum-row${active ? ' active' : ''}"
                   style="--c:${ore.color};background:${active ? ore.bg : '#0a0a0a'};
                          border-color:${active ? ore.color + '44' : 'transparent'}"
                   data-type="${type}">
        <div class="sum-left">
          <div class="sum-gem" style="background:${active ? ore.color : '#333'}"></div>
          <span class="sum-name" style="color:${active ? ore.color : '#444'}">${ore.label.toUpperCase()}</span>
        </div>
        <div class="sum-right" style="color:${active ? ore.color : '#333'}">
          ${locs.length} sites • ${veins}v • ${mines}⛏
        </div>
      </div>`;
    }).join('');

    container.querySelectorAll('.sum-row').forEach(row => {
      row.addEventListener('click', () => toggleType(row.dataset.type));
    });
  }

  // ── FILTER BUTTONS ────────────────────────────────────
  function buildFilters() {
    const bar = document.getElementById('filterbar');
    Object.entries(ORES).forEach(([type, ore]) => {
      const count = LOCATIONS.filter(l => l.type === type).length;
      const btn = document.createElement('button');
      btn.className = 'ore-btn active';
      btn.dataset.type = type;
      btn.style.setProperty('--c', ore.color);
      btn.style.color = ore.color;
      btn.style.borderColor = ore.color;
      btn.style.background = ore.bg;

      btn.innerHTML = `<span class="gem" style="background:${ore.color}"></span>
        ${ore.label.toUpperCase()}
        <span style="opacity:0.6;font-size:8px">(${count})</span>`;

      btn.addEventListener('click', () => toggleType(type));
      bar.appendChild(btn);
    });
  }

  function toggleType(type) {
    if (activeTypes.has(type)) {
      activeTypes.delete(type);
    } else {
      activeTypes.add(type);
    }
    updateFilterBtn(type);
    renderMarkers();
    updateLocList();
    buildSummary();
  }

  function updateFilterBtn(type) {
    const ore = ORES[type];
    const btn = document.querySelector(`.ore-btn[data-type="${type}"]`);
    if (!btn) return;
    const on = activeTypes.has(type);
    btn.classList.toggle('active', on);
    btn.style.color       = on ? ore.color : '#555';
    btn.style.borderColor = on ? ore.color : '#333';
    btn.style.background  = on ? ore.bg   : '#0d0d0d';
    const gem = btn.querySelector('.gem');
    if (gem) gem.style.background = on ? ore.color : '#444';
  }

  window.toggleAll = function () {
    const allOn = activeTypes.size === Object.keys(ORES).length;
    if (allOn) {
      activeTypes.clear();
    } else {
      Object.keys(ORES).forEach(t => activeTypes.add(t));
    }
    Object.keys(ORES).forEach(t => updateFilterBtn(t));
    renderMarkers();
    updateLocList();
    buildSummary();
  };

  // ── RESIZE ────────────────────────────────────────────
  window.addEventListener('resize', () => {
    // Re-fit on resize
    if (imgW) resetView();
  });

  // ── INIT ──────────────────────────────────────────────
  buildFilters();
  buildSummary();
  updatePanel();
  updateLocList();

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') deselect();
    if (e.key === '=' || e.key === '+') zoom(1.2);
    if (e.key === '-') zoom(0.83);
    if (e.key === '0') resetView();
  });

})();
