// shots.js — deterministic staged states for the 4 screenshots (?shot=).
// One job: set up a named state. Live frames come from the real loop;
// staged frames are labelled as such in the gate report (L-G8).
import { PITCH } from './config.js';
import { newMatch, pushCommentary, logEvent } from './state.js';

// Place the ball with a carrier and give the match plausible numbers.
function seedStats(state, o) {
  Object.assign(state.stats, o.stats);
  state.scoreHome = o.scoreHome;
  state.scoreAway = o.scoreAway;
  state.clock = o.clock;
  state.half = o.clock >= 90 ? 2 : 1;
  state.crowd.noise = o.noise ?? 78;
  state.momentum = o.momentum ?? 0;
  state.goalScorer = o.scorer ?? '';
  state.concededLeft = o.concededLeft ?? 0;
  state.concededRight = o.concededRight ?? 0;
  (o.comments ?? []).forEach((c) => pushCommentary(state, c));
  // Seeded events carry their OWN minute (v2 fix): logEvent stamps the
  // current minute, which printed "90' KANE 51' (shot)" — a double minute.
  (o.events ?? []).forEach((e) => {
    state.events.unshift({ minute: e.minute, text: e.text });
  });
  if (state.events.length > 6) state.events.length = 6;
}

const BASE_STATS = {
  possHome: 0, possAway: 0, shotsHome: 0, shotsAway: 0,
  passesHome: 0, passesAway: 0, passOkHome: 0, passOkAway: 0,
  foulsHome: 0, foulsAway: 0, cornersHome: 0, cornersAway: 0,
  xgHome: 0, xgAway: 0, savesHome: 0, savesAway: 0,
};

export function applyShot(state, shot) {
  const s = state;
  if (shot === 'kickoff') {
    s.mode = 'kickoff';
    s.demo = true;
    s.message = 'KICK OFF — press ENTER to start';
    pushCommentary(s, 'The teams are out. Merpati Bay in blue, Kestrel in red.');
    return s;
  }
  if (shot === 'play') {
    // Mid-second-half, live: RIZKI carries the ball up the left wing.
    s.mode = 'play';
    s.demo = false;
    seedStats(s, {
      scoreHome: 2, scoreAway: 1, clock: 134, noise: 84, momentum: 12,
      scorer: 'AGUS #9 (2)',
      stats: {
        ...BASE_STATS,
        possHome: 212, possAway: 180, shotsHome: 7, shotsAway: 4,
        passesHome: 132, passesAway: 98, passOkHome: 116, passOkAway: 81,
        foulsHome: 6, foulsAway: 3, cornersHome: 5, cornersAway: 2,
        xgHome: 1.84, xgAway: 0.97, savesHome: 2, savesAway: 5,
      },
      comments: [
        '67\' RIZKI carries it up the left — AGUS is free in the box!',
        '66\' KANE shoots — DARMO saves low to his right. Still 2-1.',
        '64\' GOAL! AGUS heads in the corner. Merpati Bay 2-1!',
      ],
      events: [
        { minute: 64, text: 'AGUS (header)' }, { minute: 51, text: 'KANE (shot)' },
        { minute: 23, text: 'RIZKI (pass)' },
      ],
    });
    const rizki = s.players.find((p) => p.no === 8 && p.team === 'home');
    const agus = s.players.find((p) => p.no === 9 && p.team === 'home');
    rizki.px = PITCH.x + PITCH.w * 0.42; rizki.py = PITCH.y + PITCH.h * 0.3;
    rizki.hasBall = true; s.controlled = rizki;
    agus.px = PITCH.x + PITCH.w * 0.82; agus.py = PITCH.y + PITCH.h * 0.42;
    s.ball.x = rizki.px + 14; s.ball.y = rizki.py + 8;
    s.ball.trail = [
      { x: rizki.px - 10, y: rizki.py, z: 0 }, { x: rizki.px - 30, y: rizki.py + 4, z: 0 },
      { x: rizki.px - 52, y: rizki.py + 8, z: 0 }, { x: rizki.px - 74, y: rizki.py + 12, z: 0 },
    ];
    s.shotPower = 0;
    return s;
  }
  if (shot === 'goal') {
    // The moment after a goal: GOAL! banner up, crowd wave running.
    s.mode = 'goal';
    s.demo = false;
    seedStats(s, {
      scoreHome: 3, scoreAway: 1, clock: 148, noise: 96, momentum: 24,
      scorer: 'AGUS #9 (3)',
      stats: {
        ...BASE_STATS,
        possHome: 238, possAway: 192, shotsHome: 9, shotsAway: 5,
        passesHome: 151, passesAway: 104, passOkHome: 134, passOkAway: 87,
        foulsHome: 7, foulsAway: 4, cornersHome: 6, cornersAway: 2,
        xgHome: 2.41, xgAway: 1.02, savesHome: 2, savesAway: 6,
      },
      comments: [
        '74\' GOAL! AGUS completes his hat-trick — the North Stand is on its feet!',
        '74\' The shot rose over VOLK and in off the bar. 3-1 Merpati Bay!',
      ],
      events: [
        { minute: 74, text: 'AGUS (hat-trick)' }, { minute: 64, text: 'AGUS (header)' },
        { minute: 51, text: 'KANE (shot)' },
      ],
    });
    const agus = s.players.find((p) => p.no === 9 && p.team === 'home');
    agus.px = PITCH.x + PITCH.w * 0.86; agus.py = PITCH.y + PITCH.h * 0.5;
    agus.kickFlash = 0.3;
    s.ball.x = PITCH.x + PITCH.w + 14; s.ball.y = PITCH.y + PITCH.h / 2;
    s.ball.z = 18; s.ball.vz = 40;
    s.goalBanner = 3;
    s.goalTimer = 3;
    s.lastGoal = 'AGUS #9 — HAT-TRICK!  74\'  ·  MBY 3 — 1 KES';
    s.crowd.wave = 1;
    return s;
  }
  if (shot === 'fulltime') {
    s.mode = 'fulltime';
    s.demo = false;
    seedStats(s, {
      scoreHome: 3, scoreAway: 1, clock: 180, noise: 88, momentum: 18,
      scorer: 'AGUS #9 (3)',
      concededLeft: 1, concededRight: 0,
      stats: {
        ...BASE_STATS,
        possHome: 312, possAway: 248, shotsHome: 11, shotsAway: 6,
        passesHome: 198, passesAway: 141, passOkHome: 174, passOkAway: 118,
        foulsHome: 9, foulsAway: 5, cornersHome: 7, cornersAway: 3,
        xgHome: 2.86, xgAway: 1.31, savesHome: 3, savesAway: 8,
      },
      comments: [
        'FULL TIME — Merpati Bay 3-1 Kestrel Rovers. AGUS takes the cup!',
        '90\' The whistle goes. The North Stand sings all the way home.',
      ],
      events: [
        { minute: 74, text: 'AGUS (hat-trick)' }, { minute: 64, text: 'AGUS (header)' },
        { minute: 51, text: 'KANE (shot)' },
      ],
    });
    return s;
  }
  return s;
}

export function freshStateForQuery() {
  const q = new URLSearchParams(location.search);
  const seed = Number(q.get('seed') ?? 1) || 1;
  const state = newMatch(seed);
  state.calm = q.get('calm') === '1'; // training mode (no tackles/interceptions)
  const shot = q.get('shot');
  if (shot) applyShot(state, shot);
  else { state.mode = 'kickoff'; state.demo = true; }
  return state;
}
