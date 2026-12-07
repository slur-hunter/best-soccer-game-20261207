// main.js — the game loop: input → AI → physics → render.
// One job: wire the modules together and run the match. No drawing here.
import { W, H, PITCH, MATCH_SECONDS, HALF_SECONDS, FEEL } from './config.js';
import { newMatch, clockText, matchMinute, pushCommentary, logEvent, resetKickoff } from './state.js';
import { stepBall, movePlayer, doPass, doShoot, tryTrap, ballCarrier, dist, attachBallToCarrier } from './physics.js';
import { updateAI } from './ai.js';
import { drawScene } from './render.js';
import { drawHUD, drawTitleOverlay, drawFullTime, drawClockBug } from './hud.js';
import { makeInput, consume } from './input.js';
import { freshStateForQuery } from './shots.js';
import { ensureAudio, sfx, setMuted, isMuted } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = W;
canvas.height = H;

const input = makeInput(canvas);
let state = freshStateForQuery();

// Test hooks: the capture harness drives the game through these.
window.__game = {
  get state() { return state; },
  start() { startMatch(); },
  restart() { state = newMatch(state.seed); state.mode = 'kickoff'; state.demo = false; },
  pressEnter() { input.enterPressed = true; },
};

let last = performance.now();
let trauma = 0;
let hitStopUntil = 0;
let timeScale = 1;

function addTrauma(amount) { trauma = Math.min(1, trauma + amount); }

function startMatch() {
  if (state.mode === 'kickoff' || state.mode === 'fulltime') {
    if (state.mode === 'fulltime') state = newMatch(state.seed);
    state.mode = 'play';
    state.demo = false;
    state.message = '';
    sfx.whistle(true);
    pushCommentary(state, 'And we are under way at Merpati Bay!');
    logEvent(state, 'Kick-off');
  }
}

function onGoal(scoringSide) {
  const scorer = state.players.find((p) => p.hasBall) ??
    state.players.find((p) => p.team === scoringSide && p.no === 9);
  const scorerName = scoringSide === 'home' ? (scorer?.name ?? 'AGUS') : (scorer?.name ?? 'KANE');
  if (scoringSide === 'home') {
    state.scoreHome += 1;
    state.goalScorer = `${scorerName} #${scorer?.no ?? 9} (${state.scoreHome})`;
  } else {
    state.scoreAway += 1;
    state.goalScorer = `${scorerName} #${scorer?.no ?? 10} (${state.scoreAway})`;
    if (scorer && scorer.px < PITCH.x + PITCH.w * 0.35) state.concededLeft += 1;
    else state.concededRight += 1;
  }
  state.goalBanner = 3;
  state.lastGoal = `${scorerName} #${scorer?.no ?? 9} — ${matchMinute(state)}'  ·  MBY ${state.scoreHome} — ${state.scoreAway} KES`;
  state.crowd.noise = 96;
  state.crowd.wave = 1;
  state.momentum = Math.max(-100, Math.min(100, state.momentum + (scoringSide === 'home' ? 18 : -18)));
  pushCommentary(state, `${matchMinute(state)}' GOAL! ${scorerName} scores — MBY ${state.scoreHome}, KES ${state.scoreAway}!`);
  logEvent(state, `${scorerName} ${matchMinute(state)}'`);
  sfx.goalCheer();
  addTrauma(FEEL.traumaGoal);
  hitStopUntil = performance.now() + FEEL.hitStopGoal * 1000;
  state.mode = 'goal';
  state.goalTimer = 3;
}

function handleBallEvent(ev) {
  if (ev === 'goal-home') onGoal('home');
  else if (ev === 'goal-away') onGoal('away');
  else if (ev === 'corner-home') {
    // Ball out over the right (away) goal line: corner to the home attack.
    state.stats.cornersHome += 1;
    pushCommentary(state, `${matchMinute(state)}' Corner to Merpati Bay — ${state.stats.cornersHome} so far.`);
    resetKickoff(state, 'home');
  } else if (ev === 'corner-away') {
    // Ball out over the left (home) goal line: corner to the away attack.
    state.stats.cornersAway += 1;
    pushCommentary(state, `${matchMinute(state)}' Corner to Kestrel — ${state.stats.cornersAway} so far.`);
    resetKickoff(state, 'away');
  }
}

function humanControl(dt) {
  const p = state.controlled;
  if (!p || state.demo) return;
  // Movement.
  const mx = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  const my = (input.down ? 1 : 0) - (input.up ? 1 : 0);
  if (mx !== 0 || my !== 0) {
    const len = Math.hypot(mx, my);
    const tx = p.px + (mx / len) * 60;
    const ty = p.py + (my / len) * 60;
    movePlayer(p, tx, ty, dt, input.sprint, state.staminaFrozen);
  } else if (!state.staminaFrozen) {
    p.stamina = Math.min(100, p.stamina + 4 * dt);
  }
  // Pass: X, or click to pass toward the mouse.
  const wantPass = consume(input, 'passPressed') || input.mouseDown;
  if (wantPass && p.hasBall) {
    // Aim: the teammate nearest the mouse (click) else the furthest forward.
    let target = null;
    if (input.mouseDown) {
      let bd = Infinity;
      for (const q of state.players) {
        if (q.team !== 'home' || q === p) continue;
        const d = dist(input.mouseX, input.mouseY, q.px, q.py);
        if (d < bd) { bd = d; target = q; }
      }
      input.mouseDown = false;
    } else {
      let bx = -Infinity;
      for (const q of state.players) {
        if (q.team !== 'home' || q === p) continue;
        if (q.px > bx) { bx = q.px; target = q; }
      }
    }
    if (target) {
      doPass(state, p, target);
      sfx.pass();
      addTrauma(FEEL.traumaPass);
      pushCommentary(state, `${matchMinute(state)}' ${p.name} finds ${target.name} — pass ${state.stats.passesHome} of the match.`);
    }
  }
  // Shoot: hold SPACE to charge, release to shoot. A frozen charge
  // (shotFrozen, set by the staged play shot) holds the meter on screen
  // for the screenshot and never fires.
  if (p.hasBall && !state.shotFrozen) {
    if (input.shootHeld) {
      state.shotCharging = true;
      state.shotPower = Math.min(100, state.shotPower + 90 * dt);
    } else if (state.shotCharging) {
      doShoot(state, p, Math.max(25, state.shotPower));
      sfx.kick();
      addTrauma(FEEL.traumaShot);
      hitStopUntil = performance.now() + FEEL.hitStopShot * 1000;
      state.shotCharging = false;
      state.shotPower = 0;
      pushCommentary(state, `${matchMinute(state)}' ${p.name} SHOOTS — the ball rises toward goal!`);
    }
  } else if (!p.hasBall && !state.shotFrozen) {
    state.shotCharging = false;
    state.shotPower = 0;
  }
  // Switch control to the ball carrier when the team wins it back.
  const carrier = ballCarrier(state);
  if (carrier && carrier.team === 'home' && carrier !== p) {
    state.controlled = carrier;
  }
}

function tick(now) {
  requestAnimationFrame(tick);
  let dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const t = now / 1000;

  // Hit-stop: freeze the sim briefly on big impacts (real time restores it).
  if (now < hitStopUntil) timeScale = 0.05;
  else timeScale = 1;
  dt *= timeScale;

  // Trauma shake decays in REAL time so it never freezes off-centre.
  const realDt = Math.min(0.05, (now - last) / 1000) || dt;
  trauma = Math.max(0, trauma - 1.2 * 0.016);
  const shake = trauma * trauma;
  const shX = shake * 10 * Math.sin(t * 31);
  const shY = shake * 7 * Math.sin(t * 47);

  if (consume(input, 'enterPressed')) { ensureAudio(); state.frozen = false; startMatch(); }
  if (consume(input, 'restartPressed')) { state = newMatch(state.seed); state.mode = 'kickoff'; state.demo = false; }
  if (consume(input, 'mutePressed')) setMuted(!isMuted());

  if (!state.frozen && (state.mode === 'play' || state.mode === 'goal')) {
    state.clock += dt;
    if (state.clock >= HALF_SECONDS && state.half === 1 && state.mode === 'play') {
      state.half = 2;
      pushCommentary(state, 'Half time — MBY ' + state.scoreHome + ', KES ' + state.scoreAway + '. Second half under way.');
      logEvent(state, 'Half-time');
      sfx.whistle();
    }
    if (state.clock >= MATCH_SECONDS) {
      state.mode = 'fulltime';
      sfx.whistle(true);
      pushCommentary(state, `FULL TIME — Merpati Bay ${state.scoreHome}-${state.scoreAway} Kestrel Rovers.`);
      logEvent(state, 'Full-time');
    }
    // Possession clock.
    const carrier = ballCarrier(state);
    if (carrier) {
      if (carrier.team === 'home') state.stats.possHome += dt;
      else state.stats.possAway += dt;
    }
    // Goal banner countdown, then kickoff.
    if (state.mode === 'goal') {
      state.goalTimer -= dt;
      state.goalBanner = Math.max(0, state.goalTimer);
      if (state.goalTimer <= 0) resetKickoff(state, state.scoreHome > state.scoreAway ? 'home' : 'away');
    }
    humanControl(dt);
    updateAI(state, dt);
    // The ball rides with the dribbler (v2 fix); then it moves freely.
    attachBallToCarrier(state);
    const ev = stepBall(state, dt);
    if (ev) handleBallEvent(ev);
    // Trap loose balls. In calm (training) mode away players never intercept,
    // so a pass deterministically reaches its teammate.
    for (const p of state.players) {
      if (state.calm && p.team === 'away') continue;
      tryTrap(state, p);
    }
    // Open-man indicator (v2 addition): the home teammate with the most
    // space to the nearest opponent, recomputed every tick.
    let openMan = null, openSpace = 0;
    for (const q of state.players) {
      if (q.team !== 'home' || q === carrier) continue;
      let nearest = Infinity;
      for (const o of state.players) {
        if (o.team !== 'home') nearest = Math.min(nearest, dist(q.px, q.py, o.px, o.py));
      }
      if (nearest > openSpace) { openSpace = nearest; openMan = q; }
    }
    state.openMan = openMan;
    state.openManSpace = Math.round(openSpace / 10); // px -> ~metres
    // Crowd noise decays back toward base; wave fades.
    state.crowd.noise += (62 + (state.goalBanner > 0 ? 30 : 0) - state.crowd.noise) * 0.4 * dt;
    state.crowd.wave = Math.max(0, state.crowd.wave - dt * 0.25);
    if (state.passTarget) {
      state.passTarget.t -= dt;
      if (state.passTarget.t <= 0) state.passTarget = null;
    }
  }

  // Draw: background FIRST, then scene, then HUD (never a fill after drawScene).
  ctx.save();
  ctx.translate(shX, shY);
  drawScene(ctx, state, t);
  ctx.restore();
  drawHUD(ctx, state);
  if (state.mode === 'kickoff') drawTitleOverlay(ctx, state);
  if (state.mode === 'fulltime') drawFullTime(ctx, state);
  // v10: clock bug LAST — it must stay bright on top of the overlays.
  drawClockBug(ctx, state);
}

requestAnimationFrame(tick);
