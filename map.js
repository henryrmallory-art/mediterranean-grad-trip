// map.js — Leaflet setup, real road polyline, stop markers, panel rendering.
// Exposes a global MAP object that game.js uses.

const MAP = (() => {
  // ---- Build map -------------------------------------------------------
  const map = L.map('map', {
    zoomControl: true,
    attributionControl: true,
    worldCopyJump: false,
    preferCanvas: true,    // canvas renderer handles 28k-point polylines smoothly
    keyboard: false,       // we own the arrow keys — don't let Leaflet pan with them
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    maxZoom: 18,
    subdomains: 'abcd',
    attribution: '&copy; OpenStreetMap &copy; CARTO · routing &copy; OSRM'
  }).addTo(map);

  // ---- Stitch the 7 OSRM segments into one master path ---------------
  // PATH is one big [[lat, lng], ...] array. We also build:
  //  - PATH_CUM_KM[i]: distance in km from PATH[0] to PATH[i]
  //  - STOP_PROGRESS[i]: distance in km along PATH where stop i sits
  const PATH = [];
  const PATH_CUM_KM = [0];
  const STOP_PROGRESS = [0];  // stop 0 (Tarragona) is at km 0

  const R = 6371; // earth radius km
  function hav(a, b) {
    const dLat = (b[0] - a[0]) * Math.PI / 180;
    const dLng = (b[1] - a[1]) * Math.PI / 180;
    const s = Math.sin(dLat / 2) ** 2
      + Math.cos(a[0] * Math.PI / 180) * Math.cos(b[0] * Math.PI / 180)
        * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(s));
  }

  ROUTES.forEach((seg, segIdx) => {
    // The first segment includes its full coordinates; subsequent
    // segments skip their first point (it's the same as the previous
    // segment's last point — the shared stop).
    const startAt = segIdx === 0 ? 0 : 1;
    for (let i = startAt; i < seg.coords.length; i++) {
      const pt = seg.coords[i];
      const prev = PATH[PATH.length - 1];
      PATH.push(pt);
      const cum = prev ? PATH_CUM_KM[PATH_CUM_KM.length - 1] + hav(prev, pt) : 0;
      PATH_CUM_KM.push(cum);
    }
    // Stop progress = cumulative distance at end of this segment
    STOP_PROGRESS.push(PATH_CUM_KM[PATH_CUM_KM.length - 1]);
  });

  const TOTAL_KM = PATH_CUM_KM[PATH_CUM_KM.length - 1];

  // Fit map to the full route
  const bounds = L.latLngBounds(PATH);
  map.fitBounds(bounds, { padding: [60, 60] });

  // ---- Route polylines ------------------------------------------------
  const routeLine = L.polyline(PATH, {
    className: 'route',
    color: '#C44536',
    weight: 4,
    opacity: 0.85,
  }).addTo(map);

  const completedLine = L.polyline([PATH[0]], {
    className: 'route-completed',
    color: '#D4A017',
    weight: 4,
    opacity: 0.9,
  }).addTo(map);

  function setCompletedProgress(progressKm) {
    // Binary search for the index whose cumulative dist <= progressKm
    let lo = 0, hi = PATH_CUM_KM.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (PATH_CUM_KM[mid] <= progressKm) lo = mid;
      else hi = mid - 1;
    }
    const sliced = PATH.slice(0, lo + 1);
    // Add the interpolated point so the gold line tip meets the car exactly
    if (lo < PATH.length - 1) {
      const segStart = PATH_CUM_KM[lo];
      const segEnd = PATH_CUM_KM[lo + 1];
      const segLen = segEnd - segStart;
      const t = segLen > 0 ? (progressKm - segStart) / segLen : 0;
      const a = PATH[lo], b = PATH[lo + 1];
      sliced.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
    completedLine.setLatLngs(sliced);
  }

  // ---- Path lookup: km along path → [lat, lng] + heading -------------
  function positionAt(progressKm) {
    progressKm = Math.max(0, Math.min(TOTAL_KM, progressKm));
    let lo = 0, hi = PATH_CUM_KM.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (PATH_CUM_KM[mid] <= progressKm) lo = mid;
      else hi = mid - 1;
    }
    if (lo >= PATH.length - 1) {
      return { lat: PATH[lo][0], lng: PATH[lo][1], headingDeg: bearing(PATH[lo - 1], PATH[lo]) };
    }
    const segStart = PATH_CUM_KM[lo];
    const segEnd = PATH_CUM_KM[lo + 1];
    const segLen = segEnd - segStart;
    const t = segLen > 0 ? (progressKm - segStart) / segLen : 0;
    const a = PATH[lo], b = PATH[lo + 1];
    return {
      lat: a[0] + (b[0] - a[0]) * t,
      lng: a[1] + (b[1] - a[1]) * t,
      headingDeg: bearing(a, b),
      pathIndex: lo,
    };
  }

  function bearing(a, b) {
    const φ1 = a[0] * Math.PI / 180;
    const φ2 = b[0] * Math.PI / 180;
    const Δλ = (b[1] - a[1]) * Math.PI / 180;
    const y = Math.sin(Δλ) * Math.cos(φ2);
    const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
    return ((Math.atan2(y, x) * 180 / Math.PI) + 360) % 360;
  }

  // ---- Landmark markers (3D-ish photo pins, lifted with shadows) -----
  LANDMARKS.forEach(lm => {
    const icon = L.divIcon({
      className: '',
      html: `
        <div class="landmark-wrap">
          <div class="landmark-marker" style="background-image: url('${lm.photo}');">
            <span class="landmark-label">${lm.name}</span>
          </div>
        </div>`,
      iconSize: [56, 56],
      iconAnchor: [28, 28],
    });
    const marker = L.marker([lm.lat, lm.lng], { icon, riseOnHover: true }).addTo(map);
    const popupHtml = `
      <img class="landmark-popup-img" src="${lm.photo}" alt="${lm.name}"
           onerror="this.style.display='none'" />
      <div class="landmark-popup-body">
        <p class="landmark-popup-kind">${lm.kind}</p>
        <h3 class="landmark-popup-name">${lm.name}</h3>
        <p class="landmark-popup-blurb">${lm.blurb}</p>
      </div>`;
    marker.bindPopup(popupHtml, {
      className: 'landmark-popup',
      maxWidth: 280,
      closeButton: true,
      autoPan: false,   // don't fight the user's view when they click
    });
  });

  // ---- Stop markers ---------------------------------------------------
  const markers = TRIP.stops.map((stop, i) => {
    const icon = L.divIcon({
      className: '',
      html: `<div class="stop-marker"><span>${i + 1}</span></div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 30],
    });
    const m = L.marker([stop.lat, stop.lng], { icon }).addTo(map);
    m.on('click', () => showPanel(stop));
    return m;
  });

  function setMarkerVisited(index) {
    markers[index].setIcon(L.divIcon({
      className: '',
      html: `<div class="stop-marker visited"><span>${index + 1}</span></div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 30],
    }));
  }

  // ---- Car marker -----------------------------------------------------
  function carSvg(rotationDeg) {
    return `
      <div class="car-icon" style="transform: rotate(${rotationDeg}deg);">
        <svg width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
          <rect x="11" y="6" width="14" height="24" rx="4" fill="#C44536" stroke="#0B2545" stroke-width="1.5"/>
          <rect x="13" y="9" width="10" height="6" rx="1.5" fill="#A4C8E1"/>
          <rect x="13" y="22" width="10" height="4" rx="1" fill="#13315C"/>
          <rect x="12" y="5.5" width="3" height="2" rx="0.5" fill="#FFF7CE"/>
          <rect x="21" y="5.5" width="3" height="2" rx="0.5" fill="#FFF7CE"/>
          <line x1="11" y1="18" x2="25" y2="18" stroke="#0B2545" stroke-width="0.8"/>
        </svg>
      </div>
    `;
  }

  const car = L.marker(PATH[0], {
    icon: L.divIcon({ className: '', html: carSvg(0), iconSize: [36, 36], iconAnchor: [18, 18] }),
    interactive: false,
    keyboard: false,
    zIndexOffset: 1000,
  }).addTo(map);

  function setCarPosition(lat, lng, headingDeg) {
    car.setLatLng([lat, lng]);
    car.setIcon(L.divIcon({
      className: '',
      html: carSvg(headingDeg),
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    }));
  }

  // ---- Panel rendering ------------------------------------------------
  const panel = document.getElementById('panel');
  const els = {
    title: document.getElementById('panel-title'),
    dates: document.getElementById('panel-dates'),
    heroImg: document.getElementById('panel-hero-img'),
    history: document.getElementById('panel-history'),
    gallery: document.getElementById('panel-gallery'),
    activities: document.getElementById('panel-activities'),
    food: document.getElementById('panel-food'),
    hotel: document.getElementById('panel-hotel'),
    drive: document.getElementById('panel-drive'),
  };

  function showPanel(stop) {
    els.title.textContent = `${stop.name}, ${stop.country}`;
    els.dates.textContent = stop.dates;
    els.heroImg.src = stop.hero;
    els.heroImg.alt = stop.name;
    els.heroImg.onerror = () => {
      els.heroImg.style.display = 'none';
      els.heroImg.parentElement.style.background =
        'linear-gradient(135deg, var(--navy), var(--navy-soft))';
    };
    els.heroImg.onload = () => { els.heroImg.style.display = 'block'; };

    els.history.innerHTML = stop.history.map(p => `<p>${p}</p>`).join('');

    els.gallery.innerHTML = stop.gallery
      .map(url => `<img src="${url}" alt="${stop.name}" loading="lazy" />`)
      .join('');
    els.gallery.querySelectorAll('img').forEach(img => {
      img.addEventListener('click', () => openLightbox(img.src));
      img.addEventListener('error', () => img.remove());
    });

    els.activities.innerHTML = stop.activities.map(a => `<li>${a}</li>`).join('');

    if (stop.food && stop.food.length) {
      els.food.innerHTML = stop.food
        .map(f => `<div class="food-item"><strong>${f.name}</strong><span>${f.note}</span></div>`)
        .join('');
    } else {
      els.food.innerHTML = '<p style="font-size:13px;color:var(--navy-soft)">No restaurants today.</p>';
    }

    if (stop.hotel) {
      els.hotel.innerHTML = `
        <div class="hotel-item">
          <strong>${stop.hotel.name}${stop.hotel.price !== '—' ? `<span class="price">${stop.hotel.price}</span>` : ''}</strong>
          <span>${stop.hotel.note}</span>
        </div>`;
    } else {
      els.hotel.innerHTML = '<p style="font-size:13px;color:var(--navy-soft)">Day stop — no overnight here.</p>';
    }

    // Drive stats — use OSRM-reported distance if we have it
    let driveHtml = '';
    if (stop.index > 0) {
      const seg = ROUTES[stop.index - 1];
      if (seg) {
        const hrs = Math.floor(seg.duration_min / 60);
        const mins = Math.round(seg.duration_min % 60);
        const timeStr = hrs > 0 ? `${hrs}h ${mins}m` : `${mins} min`;
        driveHtml = `<div class="drive-item"><span><strong>${seg.distance_km} km · ${timeStr}</strong><br>${stop.driveTo?.notes || ''}</span></div>`;
      }
    }
    els.drive.innerHTML = driveHtml;

    panel.classList.add('open');
    panel.scrollTop = 0;
  }

  function hidePanel() { panel.classList.remove('open'); }
  document.getElementById('panel-close').addEventListener('click', hidePanel);

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  function openLightbox(src) { lightboxImg.src = src; lightbox.classList.remove('hidden'); }
  function closeLightbox() { lightbox.classList.add('hidden'); lightboxImg.src = ''; }
  lightbox.addEventListener('click', closeLightbox);

  // Banner
  const banner = document.getElementById('banner');
  const bannerText = document.getElementById('banner-text');
  let bannerTimer = null;
  function showBanner(text) {
    bannerText.textContent = text;
    banner.classList.remove('hidden');
    requestAnimationFrame(() => banner.classList.add('visible'));
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => banner.classList.remove('visible'), 3200);
  }

  // ---- Camera follow ---------------------------------------------------
  // The car auto-pans the map. Once the user drags or zooms manually, we
  // release the camera so they can explore. A "↺ Center on car" button
  // (also key C) re-engages auto-follow.
  let followCar = true;
  let suppressNext = false;          // swallow the next zoom/move event (it's ours)
  const recenterBtn = document.getElementById('recenter-btn');

  function setFollowing(on) {
    followCar = on;
    recenterBtn.classList.toggle('visible', !on);
  }

  // Called every frame from game.js. panTo with noMoveStart fires no events.
  function follow(lat, lng) {
    if (!followCar) return;
    map.panTo([lat, lng], { animate: false, noMoveStart: true });
  }

  // dragstart only fires on user drag — never on programmatic pan.
  map.on('dragstart', () => setFollowing(false));

  // zoomstart fires for BOTH user zooms (wheel, +/− buttons, pinch) and
  // programmatic setView/flyTo. Filter via the suppression flag.
  map.on('zoomstart', () => {
    if (suppressNext) { suppressNext = false; return; }
    setFollowing(false);
  });

  function recenterOnCar(zoom) {
    setFollowing(true);
    suppressNext = true;
    const targetZoom = zoom != null ? zoom : Math.max(map.getZoom(), 9);
    map.flyTo(car.getLatLng(), targetZoom, { duration: 0.8 });
  }

  recenterBtn.addEventListener('click', () => recenterOnCar());

  return {
    leaflet: map,
    setCarPosition,
    setMarkerVisited,
    setCompletedProgress,
    showPanel,
    hidePanel,
    showBanner,
    positionAt,
    follow,
    recenterCar: recenterOnCar,
    suppressNextZoom: () => { suppressNext = true; },
    PATH,
    PATH_CUM_KM,
    STOP_PROGRESS,
    TOTAL_KM,
    car,
  };
})();
