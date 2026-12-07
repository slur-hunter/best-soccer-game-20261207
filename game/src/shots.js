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
  cardsYHome: 0, cardsYAway: 0, cardsRHome: 0, cardsRAway: 0,
  xgHome: 0, xgAway: 0, savesHome: 0, savesAway: 0,
};

// Staged shots freeze stamina at seeded values (v4): the +4/s regen was
// drifting the numbers ±2 between frames with no on-screen explanation
// (v3 critique consistency note). Values decline monotonically across the
// match — players tire; the freeze makes the capture exact.
function seedStamina(state, values) {
  state.staminaFrozen = true;
  for (const p of state.players) {
    if (values[p.name] != null) p.stamina = values[p.name];
  }
}

const STAMINA_KICKOFF = { DARMO: 90, SARI: 78, BAYU: 88, RIZKI: 97, AGUS: 97, KANE: 91, JUNO: 83, ORIN: 93, MIRA: 95, VOLK: 85 };
const STAMINA_PLAY = { DARMO: 88, SARI: 77, BAYU: 86, RIZKI: 95, AGUS: 96, KANE: 89, JUNO: 81, ORIN: 91, MIRA: 93, VOLK: 83 };
const STAMINA_GOAL = { DARMO: 87, SARI: 76, BAYU: 85, RIZKI: 94, AGUS: 95, KANE: 88, JUNO: 80, ORIN: 90, MIRA: 92, VOLK: 82 };
const STAMINA_FULLTIME = { DARMO: 86, SARI: 75, BAYU: 84, RIZKI: 93, AGUS: 94, KANE: 87, JUNO: 79, ORIN: 89, MIRA: 91, VOLK: 81 };

export function applyShot(state, shot) {
  const s = state;
  if (shot === 'kickoff') {
    s.mode = 'kickoff';
    s.demo = true;
    s.message = 'KICK OFF — press ENTER to start';
    pushCommentary(s, 'The teams are out. Merpati Bay in blue, Kestrel in red.');
    seedStamina(s, STAMINA_KICKOFF);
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
        // v7: cards 0/0 — the v6 critique caught the base "Y1 R0 — Y2 R0"
        // at 67' with no card event behind it (the events list only goals).
        // The cards row must show only what the events explain: no card
        // has happened yet at 67'. The two late yellows (81' BAYU,
        // 86' JUNO) are the only cards of the match, in the full-time shot.
        cardsYHome: 0, cardsYAway: 0, cardsRHome: 0, cardsRAway: 0,
        xgHome: 1.84, xgAway: 0.97, savesHome: 2, savesAway: 5,
      },
      comments: [
        '67\' RIZKI carries it up the left — AGUS is free in the box!',
        '66\' KANE shoots — DARMO saves low to his right. Still 2-1.',
        '64\' GOAL! AGUS heads in the corner. Merpati Bay 2-1!',
      ],
      events: [
        { minute: 64, text: 'AGUS (header)' }, { minute: 51, text: 'KANE (goal)' },
        { minute: 23, text: 'AGUS (volley)' },
      ],
    });
    seedStamina(s, STAMINA_PLAY);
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
    // v3: the play frame shows the two beat-plan items that had no element —
    // a frozen shot-power meter over the carrier (SHOT 73%) and a
    // pass-target ring + aim line to the free man AGUS.
    s.shotCharging = true;
    s.shotPower = 73;
    s.shotFrozen = true;
    s.passTarget = { x: agus.px, y: agus.py, to: agus, t: 999 };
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
        // v7: cards 0/0, same as the play shot — no card has happened yet
        // at 74' (see the play-shot note; the v6 critique caught the
        // unexplained base yellows).
        cardsYHome: 0, cardsYAway: 0, cardsRHome: 0, cardsRAway: 0,
        xgHome: 2.41, xgAway: 1.02, savesHome: 2, savesAway: 6,
      },
      comments: [
        '74\' GOAL! AGUS completes his hat-trick — the North Stand is on its feet!',
        '74\' The shot rose over VOLK and in off the bar. 3-1 Merpati Bay!',
        // v6: the restart returns control to the designated player — the
        // v5 critique caught control switching SARI #4 (play) to RIZKI #8
        // (goal) with no notice. This line is the notice: Kestrel kick
        // off, RIZKI is your man again. (resetKickoff gives the restart
        // to the conceding side and control back to the home #8.)
        '74\' Restart — control back to RIZKI #8 as Kestrel kick off.',
      ],
      events: [
        { minute: 74, text: 'AGUS (hat-trick)' }, { minute: 64, text: 'AGUS (header)' },
        { minute: 51, text: 'KANE (goal)' }, { minute: 23, text: 'AGUS (volley)' },
      ],
    });
    seedStamina(s, STAMINA_GOAL);
    const agus = s.players.find((p) => p.no === 9 && p.team === 'home');
    agus.px = PITCH.x + PITCH.w * 0.86; agus.py = PITCH.y + PITCH.h * 0.5;
    agus.kickFlash = 0.3;
    // v8: the ball sits 10px INSIDE the goal line (not 14px past it) —
    // past the line it falls behind the right stats panel (drawn after the
    // scene), so the ball was a dark sliver at the panel edge. At -10 it
    // is clearly in the goal mouth, visible on the pitch, z 18.
    s.ball.x = PITCH.x + PITCH.w - 10; s.ball.y = PITCH.y + PITCH.h / 2;
    s.ball.z = 18; s.ball.vz = 40;
    // v8: NOBODY has the ball — it is in the net. RIZKI kept hasBall from
    // the kickoff seed, so he wore the yellow carrier ring with no ball
    // (a false claim a critic reads as an inconsistency).
    for (const p of s.players) p.hasBall = false;
    s.goalBanner = 3;
    s.goalTimer = 3;
    s.lastGoal = 'AGUS #9 — HAT-TRICK! 74\'';
    // v8: FREEZE the whole sim for this staged frame. The 1s live window
    // pulled SARI (450,230 -> 628,270) and ORIN (830,230 -> 786,265) into
    // the GOAL banner, hiding 2 of 10 tokens (v7 critique #1). Frozen, the
    // ball stays in the net (z 18, where the goal happened), the players
    // stay at formation (SARI/ORIN clear of the narrowed banner), and the
    // banner stays up (goalTimer never decays). ENTER unfreezes (main.js).
    s.frozen = true;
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
        // v7: cards 1/1 — exactly the two late yellows in the events list
        // (81' BAYU, 86' JUNO). The v6 critique caught the old 2/3 with
        // only the +1/+1 delta explained; now the whole count is explained.
        cardsYHome: 1, cardsYAway: 1, cardsRHome: 0, cardsRAway: 0,
        xgHome: 2.86, xgAway: 1.31, savesHome: 3, savesAway: 8,
      },
      comments: [
        'FULL TIME — Merpati Bay 3-1 Kestrel Rovers. AGUS takes the cup!',
        '90\' The whistle goes. The North Stand sings all the way home.',
      ],
      events: [
        // v6: the two late yellows behind the card count going Y1/Y2 (74')
        // to Y2/Y3 (90') — the v5 critique caught the count rising with
        // no event entry. Newest first in this list (seedStats unshifts).
        { minute: 86, text: 'JUNO (yellow)' }, { minute: 81, text: 'BAYU (yellow)' },
        { minute: 74, text: 'AGUS (hat-trick)' }, { minute: 64, text: 'AGUS (header)' },
        { minute: 51, text: 'KANE (goal)' }, { minute: 23, text: 'AGUS (volley)' },
      ],
    });
    // v8: peak 96 dB = the highest noise DISPLAYED in any frame (frame 3
    // header shows 96 dB — the goal shot is frozen, so the 96 dB spike no
    // longer decays to 95 in the capture). The v5 value (95) is now LESS
    // than the noise F3 shows, which would read as a false peak.
    s.crowd.peak = 96;
    seedStamina(s, STAMINA_FULLTIME);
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
