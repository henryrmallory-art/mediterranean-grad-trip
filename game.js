// game.js — Path-locked car: ↑ drives forward along the real OSRM road,
// ↓ reverses, stops auto-detect when you cross their progress mark.

(() => {
  // ---- Tunable parameters ---------------------------------------------
  const MAX_SPEED_KMH = 240;          // top speed (display)
  const ACCEL_KMH_PER_S = 110;        // forward acceleration
  const BRAKE_KMH_PER_S = 200;        // braking
  const REVERSE_MAX_KMH = -50;
  const FRICTION_60FPS = 0.985;       // coast friction per frame at 60fps
  const GAME_DISTANCE_MULT = 250;     // multiplier on real km/h → on-map km/s

  // ---- State ----------------------------------------------------------
  const STOP_TRIGGER_MARGIN_KM = 0.5;  // trigger a stop this many km before its exact point
  const state = {
    progressKm: 0,        // km along the master path
    speedKmh: 0,
    autoTour: false,
    started: false,
    lastTs: performance.now(),
  };
  const visited = new Set();
  let visitedCount = 0;

  const keys = Object.create(null);

  // ---- Stop triggers --------------------------------------------------
  function tryTriggerStops() {
    for (let i = 0; i < TRIP.stops.length; i++) {
      if (visited.has(i)) continue;
      const triggerAt = Math.max(0, MAP.STOP_PROGRESS[i] - STOP_TRIGGER_MARGIN_KM);
      if (state.progressKm >= triggerAt) {
        visited.add(i);
        TRIP.stops[i].visited = true;
        visitedCount = visited.size;
        MAP.setMarkerVisited(i);
        MAP.showBanner(`Welcome to ${TRIP.stops[i].name}`);
        // Brief delay so the banner shows before the panel opens
        setTimeout(() => MAP.showPanel(TRIP.stops[i]), 600);
        return;
      }
    }
  }

  // ---- HUD ------------------------------------------------------------
  const hud = {
    near: document.getElementById('hud-near'),
    next: document.getElementById('hud-next'),
    speed: document.getElementById('hud-speed'),
    visited: document.getElementById('hud-visited'),
    progress: document.getElementById('hud-progress-fill'),
  };

  function updateHUD() {
    // Closest stop (by abs distance in km along path)
    let nearI = 0, nearD = Infinity;
    for (let i = 0; i < TRIP.stops.length; i++) {
      const d = Math.abs(state.progressKm - MAP.STOP_PROGRESS[i]);
      if (d < nearD) { nearD = d; nearI = i; }
    }
    hud.near.textContent = TRIP.stops[nearI].name;

    // Next unvisited
    let nextI = -1;
    for (let i = 0; i < TRIP.stops.length; i++) {
      if (!visited.has(i)) { nextI = i; break; }
    }
    if (nextI === -1) {
      hud.next.textContent = 'Trip complete 🏁';
    } else {
      const kmAway = Math.max(0, MAP.STOP_PROGRESS[nextI] - state.progressKm);
      hud.next.textContent = `${TRIP.stops[nextI].name} · ${kmAway.toFixed(0)} km`;
    }

    hud.speed.textContent =
      `${Math.round(Math.abs(state.speedKmh))} km/h${state.speedKmh < -1 ? ' R' : ''}`;
    hud.visited.textContent = `${visitedCount} / ${TRIP.stops.length}`;
    hud.progress.style.width = (state.progressKm / MAP.TOTAL_KM * 100).toFixed(1) + '%';
  }

  // ---- Main loop ------------------------------------------------------
  function frame(ts) {
    const dt = Math.min(0.05, (ts - state.lastTs) / 1000);
    state.lastTs = ts;

    if (!state.started) {
      requestAnimationFrame(frame);
      return;
    }

    // ---- Input → desired throttle ----
    let accelInput = 0;
    if (state.autoTour) {
      // Always full throttle forward in auto mode (until we run off the end)
      accelInput = state.progressKm < MAP.TOTAL_KM - 0.1 ? 1 : 0;
    } else {
      if (keys['ArrowUp'] || keys['w'] || keys['W']) accelInput = 1;
      if (keys['ArrowDown'] || keys['s'] || keys['S']) accelInput = -1;
      if (keys[' '] || keys['Spacebar']) {
        // Handbrake / stop
        state.speedKmh *= 0.85;
        if (Math.abs(state.speedKmh) < 1) state.speedKmh = 0;
      }
    }

    // ---- Speed update ----
    if (accelInput > 0) {
      state.speedKmh += ACCEL_KMH_PER_S * dt;
    } else if (accelInput < 0) {
      if (state.speedKmh > 0) state.speedKmh -= BRAKE_KMH_PER_S * dt;
      else state.speedKmh -= ACCEL_KMH_PER_S * dt * 0.6;
    } else {
      state.speedKmh *= Math.pow(FRICTION_60FPS, dt * 60);
      if (Math.abs(state.speedKmh) < 0.3) state.speedKmh = 0;
    }
    state.speedKmh = Math.max(REVERSE_MAX_KMH, Math.min(MAX_SPEED_KMH, state.speedKmh));

    // ---- Move progress along path ----
    // Real km/h → real km traveled this frame → multiplied for playable map speed
    const realKmThisFrame = (state.speedKmh / 3600) * dt;
    state.progressKm += realKmThisFrame * GAME_DISTANCE_MULT;
    if (state.progressKm < 0) { state.progressKm = 0; state.speedKmh = 0; }
    if (state.progressKm > MAP.TOTAL_KM) {
      state.progressKm = MAP.TOTAL_KM;
      state.speedKmh = 0;
      state.autoTour = false;
    }

    // ---- Sync visuals ----
    const pos = MAP.positionAt(state.progressKm);
    MAP.setCarPosition(pos.lat, pos.lng, pos.headingDeg);
    MAP.setCompletedProgress(state.progressKm);
    MAP.follow(pos.lat, pos.lng);   // no-op if user has taken control of the camera

    // ---- Stop detection ----
    if (state.speedKmh !== 0) tryTriggerStops();

    updateHUD();
    requestAnimationFrame(frame);
  }

  // ---- Input handlers -------------------------------------------------
  window.addEventListener('keydown', (e) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
      e.preventDefault();
    }
    if (e.key === 't' || e.key === 'T') {
      state.autoTour = !state.autoTour;
      MAP.showBanner(state.autoTour ? 'Auto-tour ON' : 'Auto-tour OFF');
      return;
    }
    if (e.key === 'c' || e.key === 'C') {
      MAP.recenterCar();
      return;
    }
    if (e.key === 'Escape') { MAP.hidePanel(); return; }
    keys[e.key] = true;
  });
  window.addEventListener('keyup', (e) => { keys[e.key] = false; });
  // If the window loses focus (tab away, click into devtools, etc.), clear
  // every key so the car doesn't think you're still holding Up forever.
  window.addEventListener('blur', () => {
    for (const k of Object.keys(keys)) keys[k] = false;
  });

  // Touch buttons — only ▲ / ▼ matter now, but keep ◀ ▶ as decoration
  document.querySelectorAll('.tc-btn').forEach(btn => {
    const k = btn.getAttribute('data-key');
    if (k === 'ArrowLeft' || k === 'ArrowRight') {
      btn.style.opacity = '0.4';   // visually de-emphasize since path-locked
    }
    const set = (v) => { keys[k] = v; };
    btn.addEventListener('touchstart', (e) => { e.preventDefault(); set(true); }, { passive: false });
    btn.addEventListener('touchend',   (e) => { e.preventDefault(); set(false); }, { passive: false });
    btn.addEventListener('mousedown',  () => set(true));
    btn.addEventListener('mouseup',    () => set(false));
    btn.addEventListener('mouseleave', () => set(false));
  });

  if (window.matchMedia('(pointer: coarse)').matches) {
    document.getElementById('touch-controls').classList.add('visible');
  }

  // ---- Boot -----------------------------------------------------------
  document.getElementById('start-btn').addEventListener('click', () => {
    document.getElementById('intro').classList.add('hidden');
    document.getElementById('hud').classList.remove('hidden');
    state.started = true;

    // Tarragona auto-counts as visited starting point
    visited.add(0);
    TRIP.stops[0].visited = true;
    visitedCount = 1;
    MAP.setMarkerVisited(0);

    // Place car at start, zoom in so it's visible
    const pos = MAP.positionAt(0);
    MAP.setCarPosition(pos.lat, pos.lng, pos.headingDeg);
    MAP.suppressNextZoom();  // initial zoom-in shouldn't disable follow
    MAP.leaflet.setView([pos.lat, pos.lng], 9, { animate: true });
    updateHUD();
  });

  requestAnimationFrame(frame);
})();
