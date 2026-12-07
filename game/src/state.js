// state.js — the match state: clock, score, players, ball, stats, events.
// One job: hold and mutate state. No drawing, no input, no AI decisions.
import { HOME, AWAY, PITCH, MATCH_SECONDS, CROWD } from './config.js';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makePlayer(def, team, rng) {
  return {
    ...def,
    team,
    px: PITCH.x + def.x * PITCH.w,
    py: PITCH.y + def.y * PITCH.h,
    hx: PITCH.x + def.x * PITCH.w, // home formation anchor
    hy: PITCH.y + def.y * PITCH.h,
    vx: 0, vy: 0,
    stamina: 78 + Math.floor(rng() * 20), // 78..97 at kickoff
    hasBall: false,
    kickFlash: 0,
    tackleCd: 0,
    passCd: 0, // AI carrier cannot pass more than once per 1.2 s
    shotCd: 0, // AI carrier cannot shoot more than once per 2 s
  };
}

export function newMatch(seed = 1) {
  const rng = mulberry32(seed);
  const state = {
    seed,
    rng,
    mode: 'kickoff', // kickoff | play | goal | halftime | fulltime
    clock: 0, // real seconds elapsed
    scoreHome: 0,
    scoreAway: 0,
    half: 1,
    ball: { x: PITCH.x + PITCH.w / 2, y: PITCH.y + PITCH.h / 2, vx: 0, vy: 0, z: 0, vz: 0, trail: [] },
    players: [
      ...HOME.players.map((d) => makePlayer(d, 'home', rng)),
      ...AWAY.players.map((d) => makePlayer(d, 'away', rng)),
    ],
    controlled: null, // the blue player the human drives
    stats: {
      possHome: 0, possAway: 0,
      shotsHome: 0, shotsAway: 0,
      passesHome: 0, passesAway: 0,
      passOkHome: 0, passOkAway: 0,
      foulsHome: 0, foulsAway: 0,
      cornersHome: 0, cornersAway: 0,
      cardsYHome: 0, cardsYAway: 0, cardsRHome: 0, cardsRAway: 0,
      xgHome: 0, xgAway: 0,
      savesHome: 0, savesAway: 0,
    },
    crowd: { noise: CROWD.baseNoise, wave: 0, chant: 'MER-PA-TI!', peak: CROWD.baseNoise },
    momentum: 0, // -100..100, + favours home
    goalBanner: 0, // seconds left of the GOAL! banner
    goalTimer: 0,
    protectUntil: 1.5, // no tackle wins before this clock (fair first touch)
    lastGoal: '',
    commentary: [],
    events: [], // {minute, text} match-event log
    shotPower: 0, // 0..100 while charging a shot
    shotCharging: false,
    shotFrozen: false, // staged frame holds the shot meter on screen
    staminaFrozen: false, // staged shots freeze stamina at seeded values
    frozen: false, // staged frame holds the WHOLE sim (goal shot: the ball
    // stays in the net and the players stay at formation — the 1s live
    // window pulled SARI/ORIN into the GOAL banner, hiding 2 of 10 tokens)
    lastPasser: null,
    lastPassAt: 0,
    passTarget: null, // {x, y} of the aimed pass receiver
    demo: false, // autopilot: AI drives both teams (attract mode)
    calm: false, // training mode: opponents hold shape, no tackles/interceptions
    message: 'KICK OFF — press ENTER to start',
    whistle: 0,
    goalScorer: '',
    concededLeft: 0, // goals conceded from the left flank (failure report)
    concededRight: 0,
  };
  state.controlled = state.players[3]; // RIZKI, the midfielder
  state.players[3].hasBall = true;
  state.ball.x = state.players[3].px + 14;
  state.ball.y = state.players[3].py + 8;
  return state;
}

export function matchMinute(state) {
  // 0 at kickoff, 90 at full time (v2 fix: v1 showed 01:00 at kickoff).
  return Math.min(90, Math.floor((state.clock / MATCH_SECONDS) * 90));
}

export function clockText(state) {
  const total = (state.clock / MATCH_SECONDS) * 90 * 60;
  const m = Math.min(90, Math.floor(total / 60));
  const s = Math.floor(total % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function pushCommentary(state, text) {
  state.commentary.unshift(text);
  if (state.commentary.length > 4) state.commentary.pop();
}

export function logEvent(state, text) {
  state.events.unshift({ minute: matchMinute(state), text });
  if (state.events.length > 6) state.events.pop();
}

export function passAccuracy(state, side) {
  const att = side === 'home' ? state.stats.passesHome : state.stats.passesAway;
  const ok = side === 'home' ? state.stats.passOkHome : state.stats.passOkAway;
  return att === 0 ? 100 : Math.round((ok / att) * 100);
}

export function possessionPct(state, side) {
  const total = state.stats.possHome + state.stats.possAway;
  if (total <= 0) return 50;
  const v = side === 'home' ? state.stats.possHome : state.stats.possAway;
  return Math.round((v / total) * 100);
}

export function resetKickoff(state, scorerSide) {
  // After a goal: teams back to formation, ball at centre, other team kicks off.
  for (const p of state.players) {
    p.px = p.hx; p.py = p.hy; p.vx = 0; p.vy = 0; p.hasBall = false;
  }
  const kicker = scorerSide === 'home'
    ? state.players.find((p) => p.team === 'away' && p.no === 7)
    : state.players.find((p) => p.team === 'home' && p.no === 8);
  kicker.hasBall = true;
  state.ball.x = kicker.px + 14; state.ball.y = kicker.py + 8;
  state.ball.vx = 0; state.ball.vy = 0; state.ball.z = 0; state.ball.vz = 0;
  state.ball.trail = [];
  state.controlled = state.players.find((p) => p.team === 'home' && p.no === 8);
  state.goalBanner = 0;
  state.protectUntil = state.clock + 1.5; // fair first touch after the restart
  state.mode = 'play';
}
