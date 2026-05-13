// crew.js — the six guys on the trip, rendered as SVG avatars in the
// bottom-left corner. From time to time one of them grins or laughs.

const CREW = [
  {
    id: 'henry',
    name: 'Henry',
    skin: '#F5C9A4',
    hairColor: '#5C3A1E',                 // short brown
    // Tight cap: low forehead, short on the sides
    hair: '<path d="M 9 23 Q 9 9 25 7 Q 41 9 41 23 L 38 18 Q 25 12 12 18 Z"/>'
  },
  {
    id: 'will',
    name: 'Will',
    skin: '#F5C9A4',
    hairColor: '#6B4423',                 // brown, slightly tousled
    // Medium brown with a little messy fringe
    hair: '<path d="M 9 24 Q 8 8 25 6 Q 42 8 41 24 L 38 19 Q 33 14 30 18 Q 27 13 23 18 Q 18 14 15 19 Q 12 16 9 24 Z"/>'
  },
  {
    id: 'tyler',
    name: 'Tyler',
    skin: '#4A2C1A',                      // black, darker
    hairColor: '#0F0805',                 // black hair, short
    // Short, tighter to the head
    hair: '<path d="M 10 23 Q 10 11 25 9 Q 40 11 40 23 L 38 19 Q 25 14 12 19 Z"/>'
  },
  {
    id: 'jake',
    name: 'Jake',
    skin: '#F5C9A4',
    hairColor: '#D9B26A',                 // blonde "uppercut" — tall top, faded sides
    // Two paths: lighter faded sides + tall top
    hair:
      '<path d="M 11 24 L 11 28 L 14 26 L 14 22 Z" fill="#E6CD96" opacity="0.85"/>' +
      '<path d="M 36 22 L 36 26 L 39 28 L 39 24 Z" fill="#E6CD96" opacity="0.85"/>' +
      '<path d="M 12 22 Q 10 5 25 4 Q 40 5 38 22 L 34 12 Q 25 8 16 12 Z"/>'
  },
  {
    id: 'ben',
    name: 'Ben',
    skin: '#F5C9A4',
    hairColor: '#4A2F1A',                 // brown, slight wave
    // Wavy brown
    hair: '<path d="M 9 23 Q 7 7 25 6 Q 43 7 41 24 Q 36 18 33 22 Q 29 17 25 21 Q 21 17 17 22 Q 13 18 9 23 Z"/>'
  },
  {
    id: 'sam',
    name: 'Sam',
    skin: '#F5C9A4',
    hairColor: '#E6CD96',                 // blonde, short
    // Short blonde — same silhouette as Henry but lighter
    hair: '<path d="M 9 23 Q 9 9 25 7 Q 41 9 41 23 L 38 18 Q 25 12 12 18 Z"/>'
  },
];

function avatarSvg(p) {
  return `
    <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <!-- face -->
      <circle class="face" cx="25" cy="28" r="18" fill="${p.skin}" stroke="#0b2545" stroke-width="0.7"/>
      <!-- ears (peek out at sides) -->
      <ellipse cx="7.5" cy="28" rx="1.6" ry="2.4" fill="${p.skin}" stroke="#0b2545" stroke-width="0.4"/>
      <ellipse cx="42.5" cy="28" rx="1.6" ry="2.4" fill="${p.skin}" stroke="#0b2545" stroke-width="0.4"/>
      <!-- hair (in front of face/ears) -->
      <g class="hair" fill="${p.hairColor}">${p.hair}</g>
      <!-- eyebrows -->
      <path class="brow" d="M 16 21 Q 19 19.5 22 21" stroke="${p.hairColor}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
      <path class="brow" d="M 28 21 Q 31 19.5 34 21" stroke="${p.hairColor}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
      <!-- eyes -->
      <ellipse class="eye eye-l" cx="19" cy="25" rx="1.4" ry="2.0" fill="#0b2545"/>
      <ellipse class="eye eye-r" cx="31" cy="25" rx="1.4" ry="2.0" fill="#0b2545"/>
      <!-- tiny highlight in each eye -->
      <circle class="eye-shine" cx="19.4" cy="24.4" r="0.5" fill="#fff"/>
      <circle class="eye-shine" cx="31.4" cy="24.4" r="0.5" fill="#fff"/>
      <!-- nose -->
      <path d="M 25 27 L 24 32 L 26 32 Z" fill="${p.skin}" stroke="#0b2545" stroke-width="0.4"/>
      <!-- mouths — only one visible at a time, controlled by .smile / .laugh -->
      <path class="mouth mouth-normal" d="M 21 36 Q 25 37.2 29 36" stroke="#7a1a1a" stroke-width="1.3" fill="none" stroke-linecap="round"/>
      <path class="mouth mouth-smile"  d="M 19.5 34 Q 25 40 30.5 34" stroke="#7a1a1a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <path class="mouth mouth-laugh"  d="M 19 33.5 Q 25 42.5 31 33.5 Q 25 38 19 33.5 Z" fill="#7a1a1a" stroke="#0b2545" stroke-width="0.3"/>
      <!-- teeth (only visible when laughing) -->
      <path class="teeth" d="M 21 34.5 Q 25 36 29 34.5 L 29 36 Q 25 37 21 36 Z" fill="#fff"/>
      <!-- cheeks (rosy when reacting) -->
      <ellipse class="cheek cheek-l" cx="13.5" cy="32" rx="2.2" ry="1.4" fill="#E07A5F"/>
      <ellipse class="cheek cheek-r" cx="36.5" cy="32" rx="2.2" ry="1.4" fill="#E07A5F"/>
    </svg>
  `;
}

function renderCrew() {
  const row = document.getElementById('crew-row');
  if (!row) return;
  row.innerHTML = CREW.map(p => `
    <div class="crew-cell" data-crew="${p.id}" title="${p.name}">
      <div class="crew-avatar">${avatarSvg(p)}</div>
      <div class="crew-name">${p.name}</div>
    </div>
  `).join('');
}

// ---- Reaction loop ---------------------------------------------------
// Every 0.8–3s, pick a random crew member who's currently "normal" and have
// them either smile (more often) or laugh (less often). The reaction lasts
// 0.9–1.8s, then they go back to normal.
function triggerReaction() {
  const cells = Array.from(document.querySelectorAll('.crew-cell'));
  const available = cells.filter(c => !c.classList.contains('smile')
                                   && !c.classList.contains('laugh'));
  if (!available.length) return;
  const cell = available[Math.floor(Math.random() * available.length)];

  const isLaugh = Math.random() < 0.4;       // ~40% laugh, ~60% smile
  const cls = isLaugh ? 'laugh' : 'smile';
  cell.classList.add(cls);

  const duration = isLaugh
    ? 850 + Math.random() * 350
    : 1100 + Math.random() * 700;

  setTimeout(() => cell.classList.remove(cls), duration);
}

function scheduleNextReaction() {
  const delay = 700 + Math.random() * 2200;
  setTimeout(() => {
    triggerReaction();
    scheduleNextReaction();
  }, delay);
}

// Render right away, but only start the laughter loop after Start is clicked
// (keeps the intro card clean).
renderCrew();
const startBtn = document.getElementById('start-btn');
if (startBtn) {
  startBtn.addEventListener('click', () => {
    document.getElementById('crew').classList.remove('hidden');
    scheduleNextReaction();
  });
}
