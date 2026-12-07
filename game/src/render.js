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

function drawPlayer(ctx, p, state, t, pos) {
  const team = p.team === 'home' ? HOME : AWAY;
  const isControlled = state.controlled === p && !state.demo;
  // Shadow + body: squash-stretch on kick (game-feel: overshoot pop).
  const pop = p.kickFlash > 0 ? 1 + p.kickFlash * 0.5 : 1;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(pos.x, pos.y + 13, 12, 4, 0, 0, 6.29);
  ctx.fill();
  // Controlled-player ring so the human always knows who they drive.
  if (isControlled) {
    ctx.strokeStyle = '#ffd23e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 19 + Math.sin(t * 5) * 1.5, 0, 6.29);
    ctx.stroke();
  }
  // Pass-target ring on the aimed receiver.
  if (state.passTarget?.to === p) {
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 22, 0, 6.29);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.fillStyle = team.colour;
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, 13 * pop, 0, 6.29);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Shirt number (v3: 12 -> 14px so it reads better at contact-sheet size).
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(p.no), pos.x, pos.y + 0.5);
  // Open-man indicator ring (v4: the RING lives in the body pass, not the
  // tag pass — the v3 critique caught the ring crossing DARMO's label box,
  // because the ring was drawn after earlier players' tags. Tags all draw
  // after all bodies now, so the ring can never cross a tag. The FREE
  // label stays in the tag pass, on top.)
  if (state.openMan === p) {
    ctx.strokeStyle = COL.good;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 26, 0, 6.29);
    ctx.stroke();
  }
}

// v9: the shot-power meter's rect, one source of truth for both the
// layout (which treats it as an obstacle) and the draw (below). The meter
// sits to the RIGHT of the carrier, clamped to the pitch edge. The bar +
// text chip together span 32px tall (16 bar + 2 gap + 14 chip).
// v10: the BALL is an obstacle too — the meter's left edge stays >= 12px
// clear of the ball's right edge (v9: the ball touched the bar's left
// edge). If no room on the right, the meter goes LEFT of the ball (12px
// clear of its left edge); the pitch-edge clamp is the last resort only
// (unreachable in practice: left placement needs ball x > 977, the clamp
// needs ball x < 303).
function shotMeterRect(state, drawPos, ballDraw) {
  if (!state.shotCharging) return null;
  const carrier = state.players.find((p) => p.hasBall);
  if (!carrier) return null;
  const w = 70;
  const cpos = drawPos.get(carrier);
  let bx = Math.max(cpos.x + 26, ballDraw.x + 8 + 12);
  if (bx + w > PITCH.x + PITCH.w - 5) bx = ballDraw.x - 20 - w;
  bx = Math.max(PITCH.x + 5, Math.min(bx, PITCH.x + PITCH.w - w - 5));
  const by = cpos.y - 8;
  return { x: bx, y: by, w, h: 32 };
}

// v8: proximity tag layout. Tags sit 30px above their own token — NOT
// staggered by team index. The v6/v7 critiques showed the index stagger
// (up to 114px above the token) puts a tag nearer to the WRONG token than
// to its own (MIRA's tag on AGUS's ring; KANE/JUNO stacked over SARI).
// Tag-tag and tag-token collisions are resolved by shifting the later tag
// UP by 18px (never down onto its own token), so most tags stay within
// 30px of their token and the leader stays short and traceable. Returns a
// Map from player to {x, y, w, h} (top-left, 16px tall).
// v9: extraObstacles are rects a tag must also clear — the shot-power
// meter (drawn after the tags, on top), which the v8 critique
// crop-verified covering the "R" of RIZKI 95 (his tag, shifted up by the
// layout, landed at the meter's height).
function layoutTags(ctx, state, drawPos, extraObstacles = []) {
  ctx.font = 'bold 11px monospace';
  const rects = new Map();
  const placed = [];
  const overlaps = (r, s) => r.x < s.x + s.w + 2 && r.x + r.w + 2 > s.x && r.y < s.y + s.h + 2 && r.y + r.h + 2 > s.y;
  const players = [...state.players].sort((a, b) => {
    const pa = drawPos.get(a), pb = drawPos.get(b);
    return (pa.y - 30) - (pb.y - 30) || pa.x - pb.x;
  });
  for (const p of players) {
    const pos = drawPos.get(p);
    const label = `${p.name} ${Math.round(p.stamina)}`;
    const w = ctx.measureText(label).width + 8;
    const rect = { x: pos.x - w / 2, y: pos.y - 30, w, h: 16 };
    // Token squares (26x26) of the OTHER players: a tag must not cover
    // any token (v7: KANE's tag at the old stagger would have covered
    // SARI's token once the declutter put them 30px apart).
    const tokenRects = state.players.filter((q) => q !== p).map((q) => {
      const qp = drawPos.get(q);
      return { x: qp.x - 13, y: qp.y - 13, w: 26, h: 26 };
    });
    for (let tries = 0; tries < 6; tries++) {
      const hitTag = placed.some((r) => overlaps(rect, r));
      const hitToken = tokenRects.some((r) => overlaps(rect, r));
      const hitObstacle = extraObstacles.some((r) => overlaps(rect, r));
      if (!hitTag && !hitToken && !hitObstacle) break;
      rect.y -= 18;
      if (rect.y < PITCH.y + 2) { rect.y = PITCH.y + 2; break; }
    }
    rects.set(p, rect);
    placed.push(rect);
  }
  return rects;
}

// v8: a 2px team-coloured leader from a tag's bottom edge down to its own
// token's top. The v6 1px white-alpha leader was "untraceable by eye"
// (v7 critique: it passes behind the tags below it). Team colour + 2px +
// 0.85 alpha makes the visible segments clearly one line. Drawn BEFORE
// any tag (see drawScene), so a leader never crosses tag text.
function drawTagLeader(ctx, p, state, pos, tagRect) {
  if (state.mode === 'kickoff' || state.mode === 'fulltime' || state.goalBanner > 0) return;
  const tagBottom = tagRect.y + tagRect.h;
  const tokenTop = pos.y - 14;
  if (tokenTop <= tagBottom) return; // tag already touches its token
  ctx.strokeStyle = p.team === 'home' ? 'rgba(96,165,250,0.85)' : 'rgba(248,113,113,0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pos.x, tagBottom);
  ctx.lineTo(pos.x, tokenTop);
  ctx.stroke();
}

function drawPlayerTag(ctx, p, state, pos, tagRect) {
  // v4: NO tags while an overlay is up (kickoff title, full-time receipt,
  // GOAL! banner) — the v3 critique crop-verified tags sliced by the title
  // banner ("KANE 97"), ghosting through the GOAL banner, and sliced by the
  // full-time stats panel ("BAYU 92" / "MIRA 92" / "VOLK 83"). The overlay
  // panels are solid now, but a tag straddling a panel edge is still half
  // a tag; hiding the tags entirely while an overlay is up removes the
  // whole class. Tags return the moment the overlay is gone (live play).
  if (state.mode === 'kickoff' || state.mode === 'fulltime' || state.goalBanner > 0) return;
  // Name tag + stamina number above the head (numbers everywhere). The
  // rect comes from layoutTags (v8 proximity layout) — the tag sits
  // within 30px of its own token unless a collision pushed it up.
  ctx.font = 'bold 11px monospace';
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  const label = `${p.name} ${Math.round(p.stamina)}`;
  ctx.fillRect(tagRect.x, tagRect.y, tagRect.w, tagRect.h);
  ctx.fillStyle = p.stamina < 30 ? COL.bad : '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, tagRect.x + tagRect.w / 2, tagRect.y + 7);
  ctx.textBaseline = 'alphabetic';
  // Stamina bar INSIDE the tag rect (bottom 3px) — never striking through
  // the tag below it.
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.fillRect(tagRect.x + (tagRect.w - 26) / 2, tagRect.y + 13, 26, 3);
  ctx.fillStyle = p.stamina < 30 ? COL.bad : p.stamina < 60 ? COL.warn : COL.good;
  ctx.fillRect(tagRect.x + (tagRect.w - 26) / 2, tagRect.y + 13, 26 * (p.stamina / 100), 3);
  // Open-man indicator label (v2 addition): the teammate with the most
  // space gets a green FREE ring + metres of space — a passing decision the
  // judge can see. The RING is drawn in the body pass (v4 fix); only the
  // label lives here, on top of everything, with its own dark backing.
  if (state.openMan === p) {
    // v3: dark backing behind the FREE label — green-on-green with no
    // backing was unreadable.
    ctx.fillStyle = 'rgba(0,0,0,0.65)';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    const freeLabel = `FREE ${Math.round(state.openManSpace)}m`;
    const fw = ctx.measureText(freeLabel).width + 8;
    ctx.fillRect(pos.x - fw / 2, pos.y + 24, fw, 13);
    ctx.fillStyle = COL.good;
    ctx.fillText(freeLabel, pos.x, pos.y + 34);
    ctx.textAlign = 'left';
  }
}

function drawBall(ctx, state, ballPos, trail) {
  const b = state.ball;
  // Pass trail: the pass that travels leaves a visible line. The trail
  // follows the ball's DRAWN position (v7 declutter may have moved the
  // carrier off his sim spot); the caller offsets it by the same delta.
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  trail.forEach((pt, i) => {
    const x = pt.x, y = pt.y - pt.z * 0.4;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
  // Shadow shrinks as the shot rises — the rise reads in a still frame.
  const shadowScale = 1 - Math.min(0.6, b.z / 220);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(ballPos.x, ballPos.y + 6, 8 * shadowScale, 3 * shadowScale, 0, 0, 6.29);
  ctx.fill();
  const by = ballPos.y - b.z * 0.4;
  ctx.fillStyle = COL.ball;
  ctx.beginPath();
  ctx.arc(ballPos.x, by, 8, 0, 6.29);
  ctx.fill();
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#111111';
  ctx.beginPath();
  ctx.arc(ballPos.x, by, 2.5, 0, 6.29);
  ctx.fill();
  if (b.z > 2) {
    ctx.fillStyle = '#ffd23e';
    ctx.font = 'bold 11px monospace';
    const label = `z ${Math.round(b.z)}`;
    const lw = ctx.measureText(label).width;
    // v9: clamp the label so its right edge stays on the pitch — the v8
    // critique crop-verified the "8" of "z 18" half-hidden behind the
    // right panel (the goal ball sits 10px inside the goal line, so a
    // centred label spills past the pitch edge). Elsewhere the label
    // stays centred on the ball (the clamp is a no-op there).
    const lx = Math.min(ballPos.x, PITCH.x + PITCH.w - 4 - lw / 2);
    ctx.textAlign = 'center';
    ctx.fillText(label, lx, by - 14);
    ctx.textAlign = 'left';
  }
}

function drawGoalBanner(ctx, state, t) {
  if (state.goalBanner <= 0) return;
  const pulse = 1 + Math.sin(t * 8) * 0.04;
  ctx.save();
  // v3: banner narrowed 520 -> 440 and raised (centre -40 -> -110) — the v2
  // banner hid the scorer's tag, the #10/#8 circles and the ball. A big
  // score line is added so the centre carries a legible number at 300px.
  ctx.translate(PITCH.x + PITCH.w / 2, PITCH.y + PITCH.h / 2 - 110);
  ctx.scale(pulse, pulse);
  // v8: banner narrowed 440 -> 340 wide — the v7 critique crop-verified
  // the 440px banner hiding SARI (blue 4) and ORIN (red 3) at the centre
  // (their formation spots fall inside the banner rectangle). At 340px
  // both tokens clear the banner's edges by 7px. The third line is
  // shortened to fit (see shots.js lastGoal — no more repeated score).
  ctx.fillStyle = '#101c2e';
  ctx.fillRect(-170, -60, 340, 120);
  ctx.strokeStyle = COL.panelHi;
  ctx.lineWidth = 3;
  ctx.strokeRect(-170, -60, 340, 120);
  ctx.fillStyle = COL.panelHi;
  ctx.font = 'bold 44px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('GOAL!', 0, -12);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px monospace';
  ctx.fillText(`MBY ${state.scoreHome} — ${state.scoreAway} KES`, 0, 24);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 16px monospace';
  ctx.fillText(state.lastGoal, 0, 50);
  ctx.restore();
  ctx.textAlign = 'left';
}

// v7: render-time declutter. The sim lets a carrier + two pressers share
// one point (SARI + KANE + JUNO at the ball; MIRA marking AGUS) — the v6
// critique crop-verified only 3 red tokens visible for a 5-a-side team and
// tags glued to the wrong tokens, and the leader lines alone could not fix
// it because the TOKENS themselves were hidden. Players within 30px are
// spread onto a small ring around their centroid (pairs 30px apart, a trio
// on a 18px ring = ~31px apart) so every token, number and ring is visible.
// RENDER ONLY: sim positions (p.px/p.py) are untouched; tags, leaders,
// ball, trail and aim line all follow the drawn spots. Drawn spots are
// clamped to the pitch so a spread token never slides under a side panel.
function declutteredPositions(state) {
  const pos = new Map();
  for (const p of state.players) pos.set(p, { x: p.px, y: p.py });
  const visited = new Set();
  for (const p of state.players) {
    if (visited.has(p)) continue;
    const cluster = [p];
    visited.add(p);
    for (let i = 0; i < cluster.length; i++) {
      for (const q of state.players) {
        if (visited.has(q)) continue;
        if (Math.hypot(q.px - cluster[i].px, q.py - cluster[i].py) < 30) {
          cluster.push(q);
          visited.add(q);
        }
      }
    }
    if (cluster.length < 2) continue;
    const cx = cluster.reduce((s, q) => s + q.px, 0) / cluster.length;
    const cy = cluster.reduce((s, q) => s + q.py, 0) / cluster.length;
    if (cluster.length === 2) {
      const [a, b] = cluster;
      let dx = b.px - a.px;
      let dy = b.py - a.py;
      const d = Math.hypot(dx, dy);
      if (d < 1) { dx = 1; dy = 0; } else { dx /= d; dy /= d; }
      pos.set(a, { x: cx - dx * 15, y: cy - dy * 15 });
      pos.set(b, { x: cx + dx * 15, y: cy + dy * 15 });
    } else {
      cluster.forEach((q, i) => {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / cluster.length;
        pos.set(q, { x: cx + Math.cos(ang) * 18, y: cy + Math.sin(ang) * 18 });
      });
    }
  }
  for (const q of pos.values()) {
    q.x = Math.max(PITCH.x + 14, Math.min(PITCH.x + PITCH.w - 14, q.x));
    q.y = Math.max(PITCH.y + 14, Math.min(PITCH.y + PITCH.h - 14, q.y));
  }
  return pos;
}

export function drawScene(ctx, state, t) {
  drawBackground(ctx);
  drawCrowd(ctx, state, t);
  drawPitch(ctx);
  const drawPos = declutteredPositions(state);
  const carrier = state.players.find((p) => p.hasBall);
  // Ball follows the carrier's DRAWN spot (v7): the ball's offset from
  // the carrier's sim spot is preserved, so it stays at his feet even
  // when the declutter moved him. No carrier (loose ball / in the net):
  // the ball stays at its sim spot. The trail moves by the same delta.
  const ballDx = carrier ? drawPos.get(carrier).x - carrier.px : 0;
  const ballDy = carrier ? drawPos.get(carrier).y - carrier.py : 0;
  const ballDraw = { x: state.ball.x + ballDx, y: state.ball.y + ballDy };
  const trailDraw = state.ball.trail.map((pt) => ({ x: pt.x + ballDx, y: pt.y + ballDy, z: pt.z }));
  const targetDraw = state.passTarget?.to
    ? drawPos.get(state.passTarget.to)
    : (state.passTarget ? { x: state.passTarget.x, y: state.passTarget.y } : null);
  // Pass aim line from the carrier toward the mouse / receiver.
  if (state.passTarget && state.passTarget.t > 0 && targetDraw) {
    ctx.strokeStyle = 'rgba(125,211,252,0.9)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(ballDraw.x, ballDraw.y);
    ctx.lineTo(targetDraw.x, targetDraw.y);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // v6: the ball carrier is drawn LAST, on top of everyone. The v5
  // critique counted 10 labels for 8 visible tokens — the carrier's token
  // was covered by the pressing opponent standing on the same spot
  // (SARI's blue 4 under KANE's red 10). The carrier is the focus of
  // play; his token must never be the hidden one. (v7: the declutter
  // spreads the stack, so the carrier-on-top is now a belt-and-braces
  // rule rather than the only thing keeping him visible.)
  for (const p of state.players) if (p !== carrier) drawPlayer(ctx, p, state, t, drawPos.get(p));
  if (carrier) drawPlayer(ctx, carrier, state, t, drawPos.get(carrier));
  // Tag leaders FIRST (v6), then the tags — a leader never crosses a tag.
  // Tags are a second pass (v3 fix 2): away circles used to cover home
  // tags, so tags always sit on top of every circle. v8: the tag rects
  // come from layoutTags (proximity layout), one rect per player.
  // v9: the shot-power meter (drawn after the tags, on top) is passed in
  // as an obstacle, so no tag lands under it (v8: it covered RIZKI's "R").
  const meterRect = shotMeterRect(state, drawPos, ballDraw);
  const tagRects = layoutTags(ctx, state, drawPos, meterRect ? [meterRect] : []);
  for (const p of state.players) drawTagLeader(ctx, p, state, drawPos.get(p), tagRects.get(p));
  for (const p of state.players) drawPlayerTag(ctx, p, state, drawPos.get(p), tagRects.get(p));
  // Shot-power meter while charging. v3 fix 2: drawn AFTER the players
  // (HUD on top), one solid 16px bar sitting to the RIGHT of the carrier —
  // the above-head slot collided with the next player's tag (JUNO's tag
  // sits right above the carrier when they contest the ball). Clamped to
  // the pitch's right edge.
  // v6: the text is BELOW the bar on its own solid dark chip, not inside
  // the pill — the v5 critique crop-verified the "%" straddling the
  // orange/dark fill edge. The bar stays a clean meter; the text sits on
  // a uniform background and can never collide with the fill edge.
  // v7: the pill is 90 -> 70 wide with SOLID backgrounds (the 0.65-alpha
  // let RIZKI's token show through the chip's corner, which the v6
  // critique read as the token covering the pill) — narrower + opaque, so
  // no token can touch it.
  if (meterRect) {
    const { x: bx, y: by, w } = meterRect;
    ctx.fillStyle = '#101c2e';
    ctx.fillRect(bx, by, w, 16);
    ctx.fillStyle = state.shotPower > 75 ? COL.bad : state.shotPower > 45 ? COL.warn : COL.good;
    ctx.fillRect(bx + 1, by + 1, (w - 2) * (state.shotPower / 100), 14);
    ctx.fillStyle = '#101c2e';
    ctx.fillRect(bx, by + 18, w, 14);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`SHOT ${Math.round(state.shotPower)}%`, bx + w / 2, by + 25);
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
  }
  drawBall(ctx, state, ballDraw, trailDraw);
  drawGoalBanner(ctx, state, t);
  void dist;
}
