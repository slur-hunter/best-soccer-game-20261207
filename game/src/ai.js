// ai.js — teammate and opponent decisions: support runs, pressing as a unit,
// goalkeeper positioning, and the demo autopilot that drives both teams.
// One job: decide where each non-controlled player goes and when it acts.
import { PITCH } from './config.js';
import { dist, movePlayer, doPass, doShoot, tryTackle, ballCarrier } from './physics.js';

function nearestTeammate(state, p, skip) {
  let best = null, bd = Infinity;
  for (const q of state.players) {
    if (q.team !== p.team || q === p || q === skip) continue;
    const d = dist(p.px, p.py, q.px, q.py);
    if (d < bd) { bd = d; best = q; }
  }
  return best;
}

function forwardTeammate(state, p) {
  // The teammate furthest toward the opponent goal, for a progressive pass.
  let best = null, bx = p.team === 'home' ? -Infinity : Infinity;
  for (const q of state.players) {
    if (q.team !== p.team || q === p) continue;
    if (p.team === 'home' ? q.px > bx : q.px < bx) { bx = q.px; best = q; }
  }
  return best;
}

function goalXFor(team) {
  return team === 'home' ? PITCH.x + PITCH.w : PITCH.x;
}

export function updateAI(state, dt) {
  const carrier = ballCarrier(state);
  for (const p of state.players) {
    p.tackleCd = Math.max(0, (p.tackleCd || 0) - dt);
    p.passCd = Math.max(0, (p.passCd || 0) - dt);
    p.shotCd = Math.max(0, (p.shotCd || 0) - dt);
    p.kickFlash = Math.max(0, p.kickFlash - dt);
    const isControlled = state.controlled === p && !state.demo;
    if (isControlled) continue;

    if (p.pos === 'GK') {
      // Goalkeeper tracks the ball along the goal line, dives on shots.
      const gy = PITCH.y + PITCH.h / 2;
      const tx = p.hx;
      const ty = gy + (state.ball.y - gy) * 0.42;
      movePlayer(p, tx, ty, dt, false, state.staminaFrozen);
      continue;
    }

    if (carrier && carrier.team === p.team) {
      if (p === carrier) {
        // Ball carrier: dribble toward goal, pass or shoot when the moment is right.
        const gx = goalXFor(p.team);
        const gy = PITCH.y + PITCH.h / 2;
        const dGoal = dist(p.px, p.py, gx, gy);
        const presser = state.players.find((q) => q.team !== p.team && dist(q.px, q.py, p.px, p.py) < 46);
        // Cooldowns (v2 fix): the v1 carrier passed ~5x/second when pressed
        // and shot ~3x/second near goal — the ball ping-ponged and no move
        // could settle. One pass per 1.2 s, one shot per 2 s.
        if (dGoal < 210 && p.shotCd <= 0 && state.rng() < 0.05) {
          doShoot(state, p, 55 + state.rng() * 35);
          p.shotCd = 2.0;
        } else if (presser && p.passCd <= 0 && state.rng() < 0.09) {
          const mate = forwardTeammate(state, p) ?? nearestTeammate(state, p);
          if (mate) { doPass(state, p, mate); p.passCd = 1.2; }
        } else {
          movePlayer(p, gx, gy + (p.hy - (PITCH.y + PITCH.h / 2)) * 0.4, dt, false, state.staminaFrozen);
        }
      } else {
        // Support run: push up into space ahead of the ball.
        const dir = p.team === 'home' ? 1 : -1;
        const tx = Math.min(PITCH.x + PITCH.w - 40, Math.max(PITCH.x + 40, state.ball.x + dir * 130));
        const ty = p.hy + (state.ball.y - p.hy) * 0.3;
        movePlayer(p, tx, ty, dt, false, state.staminaFrozen);
      }
      continue;
    }

    if (carrier) {
      // Defending: the nearest two press the carrier AS A UNIT, the rest hold shape.
      // In calm (training) mode the defence holds its shape and never presses
      // or tackles, so input can be verified deterministically.
      const pressers = state.calm ? [] : state.players
        .filter((q) => q.team === p.team && q.pos !== 'GK')
        .sort((a, b) => dist(a.px, a.py, carrier.px, carrier.py) - dist(b.px, b.py, carrier.px, carrier.py))
        .slice(0, 2);
      if (pressers.includes(p)) {
        movePlayer(p, carrier.px, carrier.py, dt, p.stamina > 30, state.staminaFrozen);
        tryTackle(state, p, carrier);
      } else {
        // Hold the line between the ball and our goal.
        const gx = goalXFor(p.team);
        const tx = p.hx + (carrier.px - p.hx) * 0.25 + (gx > PITCH.x + PITCH.w / 2 ? -30 : 30) * 0;
        const ty = p.hy + (carrier.py - p.hy) * 0.3;
        movePlayer(p, tx, ty, dt, false, state.staminaFrozen);
      }
      continue;
    }

    // Loose ball: the nearest player of each team chases it.
    const chasers = state.players
      .filter((q) => q.pos !== 'GK')
      .sort((a, b) => dist(a.px, a.py, state.ball.x, state.ball.y) - dist(b.px, b.py, state.ball.x, state.ball.y));
    if (chasers[0] === p || chasers[1] === p) movePlayer(p, state.ball.x, state.ball.y, dt, p.stamina > 25, state.staminaFrozen);
    else movePlayer(p, p.hx, p.hy, dt, false, state.staminaFrozen);
  }
}

// Demo autopilot: the human's controlled player is AI-driven too, so the
// attract mode plays itself (used by ?shot= frames and the title screen).
export function updateDemoCarrier(state) {
  if (!state.demo) return;
  const carrier = ballCarrier(state);
  if (carrier && carrier.team === 'home' && state.controlled === carrier) {
    // Let the AI section above handle it: mark controlled as AI this tick.
  }
}
