// physics.js — ball movement, shots that rise, tackles, goal/corner detection.
// One job: move the ball and players, resolve contact. No drawing, no AI.
import { PITCH, GOAL_H, FEEL } from './config.js';

export function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
export function dist(ax, ay, bx, by) { return Math.hypot(ax - bx, ay - by); }

export function stepBall(state, dt) {
  const b = state.ball;
  // Friction on the ground; the ball in the air (z > 0) keeps more speed.
  const drag = b.z > 1 ? 0.35 : 1.4;
  b.vx -= b.vx * drag * dt;
  b.vy -= b.vy * drag * dt;
  const prevX = b.x;
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  // A shot rises: z is the ball's height; vz falls back under gravity.
  if (b.z > 0 || b.vz !== 0) {
    b.vz -= 520 * dt;
    b.z += b.vz * dt;
    if (b.z <= 0) { b.z = 0; b.vz = 0; }
  }
  // Trail for the pass-that-travels / shot-that-rises read.
  b.trail.unshift({ x: b.x, y: b.y, z: b.z });
  if (b.trail.length > 14) b.trail.pop();

  const top = PITCH.y, bot = PITCH.y + PITCH.h;
  const left = PITCH.x, right = PITCH.x + PITCH.w;
  const goalTop = PITCH.y + (PITCH.h - GOAL_H) / 2;
  const goalBot = goalTop + GOAL_H;
  const inMouth = b.y > goalTop && b.y < goalBot;

  // Goal/corner detection is CROSSING-only (v2 fix): a ball sitting past
  // the line — e.g. the staged ?shot=goal frame — must not re-trigger a
  // goal every tick. v1 scored 24 goals in 1 second this way.
  if (prevX >= left && b.x < left) {
    if (inMouth && b.z < 40) return 'goal-away';
    if (inMouth) { b.x = left; b.vx = Math.abs(b.vx) * 0.5; } // over the bar
    else return 'corner-away';
  }
  if (prevX <= right && b.x > right) {
    if (inMouth && b.z < 40) return 'goal-home';
    if (inMouth) { b.x = right; b.vx = -Math.abs(b.vx) * 0.5; }
    else return 'corner-home';
  }
  // Touchlines: top/bottom bounce.
  if (b.y < top + 7) { b.y = top + 7; b.vy = Math.abs(b.vy) * 0.5; }
  if (b.y > bot - 7) { b.y = bot - 7; b.vy = -Math.abs(b.vy) * 0.5; }
  // Keep the ball inside the pitch when it is not in a goal mouth.
  if (b.x < left + 7 && !inMouth) { b.x = left + 7; b.vx = Math.abs(b.vx) * 0.4; }
  if (b.x > right - 7 && !inMouth) { b.x = right - 7; b.vx = -Math.abs(b.vx) * 0.4; }
  return null;
}

export function movePlayer(p, tx, ty, dt, sprint, staminaFrozen) {
  const dx = tx - p.px, dy = ty - p.py;
  const d = Math.hypot(dx, dy);
  if (d < 2) { p.vx = 0; p.vy = 0; return; }
  const speed = FEEL.baseSpeed * (p.pace / 80) * (sprint ? FEEL.sprintMult : 1)
    * clamp(p.stamina / 60 + 0.4, 0.55, 1.15);
  p.vx = (dx / d) * speed;
  p.vy = (dy / d) * speed;
  p.px = clamp(p.px + p.vx * dt, PITCH.x + 10, PITCH.x + PITCH.w - 10);
  p.py = clamp(p.py + p.vy * dt, PITCH.y + 10, PITCH.y + PITCH.h - 10);
  // v4: staged shots freeze stamina (state.staminaFrozen) so the
  // screenshot values are exactly the seeded ones — the +4/s regen was
  // drifting them ±2 between frames with no on-screen explanation (v3
  // critique consistency note). Movement/speed still use stamina.
  if (!staminaFrozen) {
    if (sprint) p.stamina = Math.max(0, p.stamina - FEEL.sprintDrain * dt);
    else p.stamina = Math.min(100, p.stamina + FEEL.staminaRegen * dt);
  }
}

// A tackle: defender within range of the carrier steals the ball.
// v2 fairness: no tackle can win inside 1.5 s of a kickoff (state.protectUntil),
// so the carrier always gets a first touch; win chance 0.50, cooldown 2 s.
export function tryTackle(state, defender, carrier) {
  if (defender.tackleCd > 0) return false;
  if (state.clock < (state.protectUntil ?? 0)) return false;
  if (dist(defender.px, defender.py, carrier.px, carrier.py) > 26) return false;
  defender.tackleCd = 2.0;
  const wins = state.rng() < 0.5;
  if (wins) {
    carrier.hasBall = false;
    defender.hasBall = true;
    state.ball.x = defender.px + 12;
    state.ball.y = defender.py + 6;
    state.ball.vx = 0; state.ball.vy = 0;
    defender.kickFlash = 0.25;
    return true;
  }
  // Failed tackle: a foul 1 time in 4, and the carrier keeps the ball.
  if (state.rng() < 0.25) {
    if (defender.team === 'home') state.stats.foulsHome += 1;
    else state.stats.foulsAway += 1;
    return 'foul';
  }
  return false;
}

// Who has the ball right now (null when the ball is loose).
export function ballCarrier(state) {
  return state.players.find((p) => p.hasBall) ?? null;
}

// Pass: the ball travels to the receiver; the receiver's kick flash marks it.
export function doPass(state, from, to) {
  const b = state.ball;
  const d = dist(from.px, from.py, to.px, to.py);
  const speed = Math.max(320, d * 2.4);
  b.vx = ((to.px - from.px) / d) * speed;
  b.vy = ((to.py - from.py) / d) * speed;
  b.z = 0; b.vz = 0;
  from.hasBall = false;
  from.kickFlash = 0.3;
  // The passer cannot re-trap his own pass for 0.5 s (v2 fix): v1's pass
  // was re-trapped by the passer on the next tick — the ball starts at his
  // feet, inside the 24 px trap radius, slower than the 420 trap cap.
  state.lastPasser = from;
  state.lastPassAt = state.clock;
  // A frozen pass target (t > 100, set by a staged shot) is never
  // overwritten by a live AI pass — the staged frame keeps its aim line
  // and receiver ring for the screenshot.
  if (!(state.passTarget && state.passTarget.t > 100)) {
    state.passTarget = { x: to.px, y: to.py, t: 0.6, to };
  }
  if (from.team === 'home') state.stats.passesHome += 1;
  else state.stats.passesAway += 1;
  return true;
}

// Shoot: the ball rises (vz) toward the goal; power 0..100 sets speed + height.
export function doShoot(state, from, power) {
  const b = state.ball;
  const goalX = from.team === 'home' ? PITCH.x + PITCH.w + 30 : PITCH.x - 30;
  const goalY = PITCH.y + PITCH.h / 2 + (state.rng() * 90 - 45);
  const d = dist(from.px, from.py, goalX, goalY);
  const speed = 380 + power * 5.2;
  b.vx = ((goalX - from.px) / d) * speed;
  b.vy = ((goalY - from.py) / d) * speed;
  b.vz = 90 + power * 2.2; // the shot rises
  b.z = 2;
  from.hasBall = false;
  from.kickFlash = 0.35;
  if (from.team === 'home') {
    state.stats.shotsHome += 1;
    state.stats.xgHome += Math.round((0.06 + power / 400) * 100) / 100;
  } else {
    state.stats.shotsAway += 1;
    state.stats.xgAway += Math.round((0.06 + power / 400) * 100) / 100;
  }
  return true;
}

// The ball rides with the dribbler: when a carrier holds it and the ball
// is not flying (pass/shot), snap it to the carrier's feet each tick.
// Without this the carrier runs off and leaves the ball behind (v1 defect).
export function attachBallToCarrier(state) {
  const carrier = ballCarrier(state);
  const b = state.ball;
  if (!carrier) return;
  if (b.z > 0 || Math.hypot(b.vx, b.vy) > 60) return;
  b.x = carrier.px + 14;
  b.y = carrier.py + 8;
  b.vx = 0; b.vy = 0;
}

// A loose ball near a player is trapped: possession changes, pass counts as good.
export function tryTrap(state, p) {
  const b = state.ball;
  if (ballCarrier(state)) return false;
  if (state.lastPasser === p && state.clock < (state.lastPassAt ?? 0) + 0.5) return false;
  if (dist(p.px, p.py, b.x, b.y) > 24) return false;
  if (Math.hypot(b.vx, b.vy) > 420) return false; // too hot to trap
  p.hasBall = true;
  b.x = p.px + 12; b.y = p.py + 6; b.vx = 0; b.vy = 0; b.z = 0; b.vz = 0;
  if (state.passTarget?.to === p) {
    if (p.team === 'home') state.stats.passOkHome += 1;
    else state.stats.passOkAway += 1;
    state.passTarget = null;
  }
  return true;
}
