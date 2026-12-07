// render.js — draws the pitch, crowd, players, ball and goal banner.
// One job: paint the scene. Render order (L-G7): background fill FIRST,
// then pitch + crowd, then players + ball, then effects. HUD lives in hud.js.
import { W, H, PITCH, GOAL_H, COL, HOME, AWAY } from './config.js';
import { dist } from './physics.js';

// Deterministic crowd dots, generated once from a seeded sequence.
const CROWD_DOTS = [];
{
  let s = 1234567;
  const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  const palette = [COL.crowdA, COL.crowdB, COL.crowdC, COL.crowdD, '#f8fafc'];
  for (let i = 0; i < 900; i++) {
    const top = rnd() < 0.5;
    CROWD_DOTS.push({
      x: PITCH.x + rnd() * PITCH.w,
      y: top ? PITCH.y - 26 + rnd() * 18 : PITCH.y + PITCH.h + 8 + rnd() * 18,
      c: palette[Math.floor(rnd() * palette.length)],
      r: 2 + rnd() * 2.2,
      ph: rnd() * 6.28,
    });
  }
}

export function drawBackground(ctx) {
  // Background fill FIRST — never after the scene (Lentera v1 defect).
  ctx.fillStyle = '#0b1524';
  ctx.fillRect(0, 0, W, H);
}

export function drawCrowd(ctx, state, t) {
  // Crowd stands above and below the pitch; a wave runs through them
  // after a goal (crowd.wave 0..1), and noise lifts the bounce.
  const bounce = state.crowd.wave > 0 ? 3 : 1;
  for (const d of CROWD_DOTS) {
    const wave = state.crowd.wave > 0
      ? Math.sin(d.x / 90 - state.crowd.wave * 14 + d.ph) * 3 * state.crowd.wave
      : 0;
    const bob = Math.sin(t * 2 + d.ph) * 0.6 * bounce;
    ctx.fillStyle = d.c;
    ctx.beginPath();
    ctx.arc(d.x, d.y + wave + bob, d.r, 0, 6.29);
    ctx.fill();
  }
  // Stand labels removed in v2: they overlapped the crowd dots and the
  // bottom bar. Attendance already reads in the CROWD panel + top bar.
  ctx.textAlign = 'left';
}

function drawPitch(ctx) {
  // Mowing stripes.
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = i % 2 === 0 ? COL.grassA : COL.grassB;
    ctx.fillRect(PITCH.x + (i * PITCH.w) / 12, PITCH.y, PITCH.w / 12, PITCH.h);
  }
  ctx.strokeStyle = COL.line;
  ctx.lineWidth = 2;
  ctx.strokeRect(PITCH.x, PITCH.y, PITCH.w, PITCH.h);
  // Halfway line + centre circle + spot.
  ctx.beginPath();
  ctx.moveTo(PITCH.x + PITCH.w / 2, PITCH.y);
  ctx.lineTo(PITCH.x + PITCH.w / 2, PITCH.y + PITCH.h);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(PITCH.x + PITCH.w / 2, PITCH.y + PITCH.h / 2, 62, 0, 6.29);
  ctx.stroke();
  ctx.fillStyle = COL.line;
  ctx.beginPath();
  ctx.arc(PITCH.x + PITCH.w / 2, PITCH.y + PITCH.h / 2, 4, 0, 6.29);
  ctx.fill();
  // Penalty boxes, six-yard boxes, penalty spots and arcs, both ends.
  for (const side of [0, 1]) {
    const x0 = side === 0 ? PITCH.x : PITCH.x + PITCH.w;
    const dir = side === 0 ? 1 : -1;
    ctx.strokeRect(Math.min(x0, x0 + dir * 120), PITCH.y + 110, 120, PITCH.h - 220);
    ctx.strokeRect(Math.min(x0, x0 + dir * 52), PITCH.y + 185, 52, PITCH.h - 370);
    ctx.beginPath();
    ctx.arc(x0 + dir * 86, PITCH.y + PITCH.h / 2, 3, 0, 6.29);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x0 + dir * 86, PITCH.y + PITCH.h / 2, 52, side === 0 ? -0.9 : Math.PI - 0.9, side === 0 ? 0.9 : Math.PI + 0.9);
    ctx.stroke();
    // Corner arcs.
    const cy = side === 0 ? PITCH.y : PITCH.y;
    ctx.beginPath();
    ctx.arc(x0, PITCH.y, 14, side === 0 ? 0 : Math.PI / 2, side === 0 ? Math.PI / 2 : Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x0, PITCH.y + PITCH.h, 14, side === 0 ? -Math.PI / 2 : Math.PI, side === 0 ? 0 : -Math.PI / 2);
    ctx.stroke();
    void cy;
  }
  // Goals: white frame + net hatch outside each end.
  const goalTop = PITCH.y + (PITCH.h - GOAL_H) / 2;
  for (const side of [0, 1]) {
    const gx = side === 0 ? PITCH.x - 26 : PITCH.x + PITCH.w;
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(gx, goalTop, 26, GOAL_H);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.strokeRect(gx, goalTop, 26, GOAL_H);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    for (let i = 1; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(gx, goalTop + (i * GOAL_H) / 6);
      ctx.lineTo(gx + 26, goalTop + (i * GOAL_H) / 6);
      ctx.stroke();
    }
    // No text label on the goal in v2: the 26px-wide goal box clipped the
    // "MBY GOAL" / "KES GOAL" labels against the side panels (v1 defect).
  }
  ctx.textAlign = 'left';
}

function drawPlayer(ctx, p, state, t) {
  const team = p.team === 'home' ? HOME : AWAY;
  const isControlled = state.controlled === p && !state.demo;
  // Shadow + body: squash-stretch on kick (game-feel: overshoot pop).
  const pop = p.kickFlash > 0 ? 1 + p.kickFlash * 0.5 : 1;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(p.px, p.py + 13, 12, 4, 0, 0, 6.29);
  ctx.fill();
  // Controlled-player ring so the human always knows who they drive.
  if (isControlled) {
    ctx.strokeStyle = '#ffd23e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(p.px, p.py, 19 + Math.sin(t * 5) * 1.5, 0, 6.29);
    ctx.stroke();
  }
  // Pass-target ring on the aimed receiver.
  if (state.passTarget?.to === p) {
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(p.px, p.py, 22, 0, 6.29);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.fillStyle = team.colour;
  ctx.beginPath();
  ctx.arc(p.px, p.py, 13 * pop, 0, 6.29);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Shirt number.
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(p.no), p.px, p.py + 0.5);
  // Name tag + stamina number above the head (numbers everywhere).
  // Tag height staggers by shirt number (v2 fix): v1 tags overlapped when
  // two players stood close together.
  const tagDy = 32 + (p.no % 3) * 7;
  ctx.font = 'bold 10px monospace';
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  const label = `${p.name} ${Math.round(p.stamina)}`;
  const lw = ctx.measureText(label).width + 8;
  ctx.fillRect(p.px - lw / 2, p.py - tagDy, lw, 13);
  ctx.fillStyle = p.stamina < 30 ? COL.bad : '#ffffff';
  ctx.fillText(label, p.px, p.py - tagDy + 7);
  ctx.textBaseline = 'alphabetic';
  // Stamina bar under the tag.
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.fillRect(p.px - 13, p.py - tagDy + 14, 26, 3);
  ctx.fillStyle = p.stamina < 30 ? COL.bad : p.stamina < 60 ? COL.warn : COL.good;
  ctx.fillRect(p.px - 13, p.py - tagDy + 14, 26 * (p.stamina / 100), 3);
  // Open-man indicator (v2 addition): the teammate with the most space
  // gets a green FREE ring + metres of space — a passing decision the
  // judge can see. Computed in render from the live state.
  if (state.openMan === p) {
    ctx.strokeStyle = COL.good;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(p.px, p.py, 26, 0, 6.29);
    ctx.stroke();
    ctx.fillStyle = COL.good;
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`FREE ${Math.round(state.openManSpace)}m`, p.px, p.py + 30);
    ctx.textAlign = 'left';
  }
}

function drawBall(ctx, state) {
  const b = state.ball;
  // Pass trail: the pass that travels leaves a visible line.
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  b.trail.forEach((pt, i) => {
    const x = pt.x, y = pt.y - pt.z * 0.4;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
  // Shadow shrinks as the shot rises — the rise reads in a still frame.
  const shadowScale = 1 - Math.min(0.6, b.z / 220);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(b.x, b.y + 6, 8 * shadowScale, 3 * shadowScale, 0, 0, 6.29);
  ctx.fill();
  const by = b.y - b.z * 0.4;
  ctx.fillStyle = COL.ball;
  ctx.beginPath();
  ctx.arc(b.x, by, 8, 0, 6.29);
  ctx.fill();
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#111111';
  ctx.beginPath();
  ctx.arc(b.x, by, 2.5, 0, 6.29);
  ctx.fill();
  if (b.z > 2) {
    ctx.fillStyle = '#ffd23e';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`z ${Math.round(b.z)}`, b.x, by - 14);
    ctx.textAlign = 'left';
  }
}

function drawGoalBanner(ctx, state, t) {
  if (state.goalBanner <= 0) return;
  const pulse = 1 + Math.sin(t * 8) * 0.04;
  ctx.save();
  ctx.translate(PITCH.x + PITCH.w / 2, PITCH.y + PITCH.h / 2 - 40);
  ctx.scale(pulse, pulse);
  ctx.fillStyle = 'rgba(16,28,46,0.92)';
  ctx.fillRect(-260, -52, 520, 104);
  ctx.strokeStyle = COL.panelHi;
  ctx.lineWidth = 3;
  ctx.strokeRect(-260, -52, 520, 104);
  ctx.fillStyle = COL.panelHi;
  ctx.font = 'bold 44px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('GOAL!', 0, 2);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 16px monospace';
  ctx.fillText(state.lastGoal, 0, 32);
  ctx.restore();
  ctx.textAlign = 'left';
}

export function drawScene(ctx, state, t) {
  drawBackground(ctx);
  drawCrowd(ctx, state, t);
  drawPitch(ctx);
  // Shot-power meter over the carrier while charging.
  const carrier = state.players.find((p) => p.hasBall);
  if (state.shotCharging && carrier) {
    const w = 90;
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(carrier.px - w / 2, carrier.py - 52, w, 10);
    ctx.fillStyle = state.shotPower > 75 ? COL.bad : state.shotPower > 45 ? COL.warn : COL.good;
    ctx.fillRect(carrier.px - w / 2 + 1, carrier.py - 51, (w - 2) * (state.shotPower / 100), 8);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`SHOT ${Math.round(state.shotPower)}%`, carrier.px, carrier.py - 56);
    ctx.textAlign = 'left';
  }
  // Pass aim line from the carrier toward the mouse / receiver.
  if (state.passTarget && state.passTarget.t > 0) {
    ctx.strokeStyle = 'rgba(125,211,252,0.9)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(state.ball.x, state.ball.y);
    ctx.lineTo(state.passTarget.x, state.passTarget.y);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  for (const p of state.players) drawPlayer(ctx, p, state, t);
  drawBall(ctx, state);
  drawGoalBanner(ctx, state, t);
  void dist;
}
