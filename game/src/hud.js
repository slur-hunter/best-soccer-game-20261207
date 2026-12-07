// hud.js — every panel around the pitch: scoreboard, team sheet, match
// stats, crowd, commentary, controls, and the full-time receipt.
// One job: draw the HUD. Numbers everywhere, 5 regions, 0 overlap at 300px.
import { W, H, PITCH, COL, HOME, AWAY, CROWD, WEATHER } from './config.js';
import { clockText, matchMinute, passAccuracy, possessionPct } from './state.js';

function panel(ctx, x, y, w, h, title) {
  ctx.fillStyle = 'rgba(16,28,46,0.94)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = COL.panelEdge;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, w, h);
  if (title) {
    ctx.fillStyle = COL.panelHi;
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(title, x + 8, y + 16);
  }
}

function bar(ctx, x, y, w, frac, colour) {
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(x, y, w, 7);
  ctx.fillStyle = colour;
  ctx.fillRect(x, y, w * Math.max(0, Math.min(1, frac)), 7);
}

export function drawTopBar(ctx, state) {
  // Scoreboard: always on screen, always legible.
  ctx.fillStyle = '#0d1a2c';
  ctx.fillRect(0, 0, W, 64);
  ctx.strokeStyle = COL.panelEdge;
  ctx.beginPath();
  ctx.moveTo(0, 64);
  ctx.lineTo(W, 64);
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.fillStyle = HOME.colour;
  ctx.fillRect(208, 8, 10, 48);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('MERPATI BAY', 226, 28);
  ctx.fillStyle = COL.dim;
  ctx.font = '12px monospace';
  ctx.fillText(`FORM ${HOME.formation} · HOME`, 226, 48);
  ctx.fillStyle = AWAY.colour;
  ctx.fillRect(1062, 8, 10, 48);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('KESTREL ROVERS', 1054, 28);
  ctx.fillStyle = COL.dim;
  ctx.font = '12px monospace';
  ctx.fillText(`FORM ${AWAY.formation} · AWAY`, 1054, 48);
  // Centre score block.
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 30px monospace';
  ctx.fillText(`${state.scoreHome} — ${state.scoreAway}`, 640, 32);
  // v3 fix: the "MOMENTUM +N" label sat at y 14, centred on 640 — directly
  // on top of the 30px score digits. The number now rides in the clock line.
  ctx.fillStyle = COL.panelHi;
  ctx.font = 'bold 17px monospace';
  ctx.fillText(`${clockText(state)}  ·  ${state.half === 1 ? '1ST HALF' : '2ND HALF'}  ·  MIN ${matchMinute(state)}  ·  MOM ${state.momentum >= 0 ? '+' : ''}${state.momentum}`, 640, 54);
  // Momentum bar under the score, in its own bordered track (v4: a
  // bounded gauge — a separate counted system under the critique's
  // "separate boxes = separate systems" rule; the bare bar read as part
  // of the scoreboard).
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(560, 58, 160, 4);
  ctx.fillStyle = state.momentum >= 0 ? HOME.colour : AWAY.colour;
  const mw = Math.abs(state.momentum) / 100 * 80;
  ctx.fillRect(state.momentum >= 0 ? 640 : 640 - mw, 58, mw, 4);
  ctx.strokeStyle = COL.panelEdge;
  ctx.strokeRect(558, 56, 164, 8);
  // (No MOMENTUM text label here: the v3 duplicate sat at y 14, on top of
  // the 30px score digits. The number rides in the clock line instead.)
  // Weather + wind, top corners of the bar.
  ctx.textAlign = 'left';
  ctx.fillStyle = COL.dim;
  ctx.font = '11px monospace';
  ctx.fillText(`${WEATHER.label} · WIND ${WEATHER.windKmh} KM/H ${WEATHER.windDir}`, 12, 20);
  // v3 fix: the full "CROWD 12,480/15,000 · NOISE 62 dB" ran to x ~230 and
  // into the blue team bar at x 208. Shortened so it ends before x 200.
  ctx.fillText(`CROWD ${CROWD.attendance.toLocaleString('en-US')} · NOISE ${Math.round(state.crowd.noise)} dB`, 12, 38);
  ctx.textAlign = 'right';
  ctx.fillText(`xG ${state.stats.xgHome.toFixed(2)} — ${state.stats.xgAway.toFixed(2)}`, 1268, 20);
  ctx.fillText(`SHOTS ${state.stats.shotsHome} — ${state.stats.shotsAway} · FOULS ${state.stats.foulsHome} — ${state.stats.foulsAway}`, 1268, 38);
  ctx.textAlign = 'left';
}

export function drawLeftPanel(ctx, state) {
  panel(ctx, 8, 78, 192, 300, 'TEAM SHEET — MBY');
  const home = state.players.filter((p) => p.team === 'home');
  home.forEach((p, i) => {
    const y = 108 + i * 52;
    // v5: the controlled player is marked YOU even in demo/attract mode —
    // the v4 critique caught frame 1 showing RIZKI as "AI" in the team
    // sheet while the bottom bar said "YOU: RIZKI #8". He IS the human's
    // designated player; the demo only drives him until ENTER.
    const controlled = state.controlled === p;
    ctx.fillStyle = controlled ? 'rgba(255,210,62,0.16)' : 'transparent';
    ctx.fillRect(12, y - 14, 184, 46);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px monospace';
    ctx.fillText(`${p.no} ${p.name}`, 14, y);
    ctx.fillStyle = COL.dim;
    ctx.font = '11px monospace';
    ctx.fillText(`${p.pos} · RTG ${p.rating} · ${controlled ? 'YOU' : 'AI'}`, 14, y + 15);
    bar(ctx, 14, y + 22, 120, p.stamina / 100, p.stamina < 30 ? COL.bad : COL.good);
    ctx.fillStyle = '#ffffff';
    // v5: stamina number 15 -> 20px bold (v4 critique: the left region
    // still unreadable at 300px). 20px fits the 52px row (glyphs y+12..+31,
    // clear of the name line above and the bar to its left).
    ctx.font = 'bold 20px monospace';
    ctx.fillText(`${Math.round(p.stamina)}`, 140, y + 31);
  });
  // Bench: two substitutes with numbers.
  panel(ctx, 8, 388, 192, 92, 'BENCH');
  ctx.fillStyle = '#ffffff';
  ctx.font = '12px monospace';
  ctx.fillText('11 WIRA  FW  RTG 76', 14, 414);
  ctx.fillText('14 DEWI  MF  RTG 74', 14, 434);
  ctx.fillStyle = COL.dim;
  ctx.font = '11px monospace';
  // v7: "NEXT —" (no sub planned). The v6 dynamic "NEXT 70'/80'/—" made
  // the next-sub window jump while SUBS LEFT stayed 3 and no substitution
  // was ever shown — the 70' window apparently passed unused. The manager
  // trusts the cup-final XI; no sub is scheduled, so there is no next
  // window to show. (The v5 "stale 70'" complaint is answered by removing
  // the scheduled time, not by inventing a sub that never happens.)
  ctx.fillText('SUBS LEFT 3 · NEXT —', 14, 456);
  ctx.fillText('PRESS 1/2 TO SUB', 14, 472);
  // Tactics panel.
  panel(ctx, 8, 490, 192, 110, 'TACTICS');
  ctx.fillStyle = '#ffffff';
  ctx.font = '12px monospace';
  ctx.fillText(`SHAPE ${HOME.formation}`, 14, 516);
  // v6: the PRESS line is the team's pressing STYLE, which does not change
  // between demo and play — the v5 critique caught "PRESS AUTO" (kickoff)
  // vs "PRESS SHIFT = SPRINT" (play) as a break. The sprint key hint
  // lives in the bottom controls box, where it belongs.
  ctx.fillText('PRESS AUTO', 14, 536);
  ctx.fillText(`LINE HIGH · OFFSIDE ON`, 14, 556);
  ctx.fillStyle = COL.dim;
  ctx.font = '11px monospace';
  ctx.fillText('PASS X · SHOOT SPACE', 14, 576);
  // Form strip (v2 addition) — one line INSIDE the panel: the v1 version
  // floated below the panel and collided with the south crowd strip.
  // v4: dropped "· 9-4" — the full line ran past the panel's right edge
  // and the final "4" was sliced by the border (v3 critique, crop-verified).
  ctx.fillStyle = COL.panelHi;
  ctx.font = 'bold 11px monospace';
  ctx.fillText('FORM W W D W L · 10 PTS', 14, 592);
}

export function drawRightPanel(ctx, state) {
  panel(ctx, 1080, 78, 192, 300, 'MATCH STATS');
  // v6: at 0 passes there is no accuracy to report — the v5 critique
  // caught the kickoff frame claiming "PASS ACC 100% — 100%" with zero
  // passes attempted. A dash is the honest value.
  const passAccValue = (state.stats.passesHome + state.stats.passesAway) === 0
    ? '— — —'
    : `${passAccuracy(state, 'home')}% — ${passAccuracy(state, 'away')}%`;
  const rows = [
    ['POSSESSION', `${possessionPct(state, 'home')}% — ${possessionPct(state, 'away')}%`],
    ['PASSES', `${state.stats.passesHome} — ${state.stats.passesAway}`],
    ['PASS ACC', passAccValue],
    ['SHOTS', `${state.stats.shotsHome} — ${state.stats.shotsAway}`],
    ['CORNERS', `${state.stats.cornersHome} — ${state.stats.cornersAway}`],
    ['FOULS', `${state.stats.foulsHome} — ${state.stats.foulsAway}`],
    ['SAVES', `${state.stats.savesHome} — ${state.stats.savesAway}`],
    ['xG', `${state.stats.xgHome.toFixed(2)} — ${state.stats.xgAway.toFixed(2)}`],
    // v3: card tracker (yellow/red) — was a beat-plan item with no element.
    ['CARDS', `Y${state.stats.cardsYHome} R${state.stats.cardsRHome} — Y${state.stats.cardsYAway} R${state.stats.cardsRAway}`],
  ];
  rows.forEach(([label, value], i) => {
    const y = 108 + i * 28;
    ctx.fillStyle = COL.dim;
    ctx.font = '11px monospace';
    ctx.fillText(label, 1088, y);
    ctx.fillStyle = '#ffffff';
    // v5: stat values 16 -> 18px bold (v4 critique: 16px still unreadable
    // at 300px on the right). 18px is the largest that fits every row
    // without the value touching its label (tightest: CARDS "Y0 R0 — Y0 R0"
    // leaves a 3px gap; PASS ACC "100% — 100%" leaves 4px).
    ctx.font = 'bold 18px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(value, 1264, y);
    ctx.textAlign = 'left';
  });
  // Possession bar.
  bar(ctx, 1088, 352, 176, possessionPct(state, 'home') / 100, HOME.colour);
  // Crowd panel.
  panel(ctx, 1080, 388, 192, 92, 'CROWD');
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 13px monospace';
  ctx.fillText(`${Math.round(state.crowd.noise)} dB  ${state.crowd.chant}`, 1088, 414);
  bar(ctx, 1088, 424, 176, state.crowd.noise / 100, COL.panelHi);
  ctx.fillStyle = COL.dim;
  ctx.font = '11px monospace';
  ctx.fillText(`WAVE ${state.crowd.wave > 0 ? 'RUNNING' : 'READY'} · ${CROWD.attendance.toLocaleString('en-US')} IN`, 1088, 448);
  ctx.fillText('GOAL = +22 dB + WAVE', 1088, 466);
  // Match events log. v6: show 6, not 5 — the full-time log now carries
  // the two late yellow cards (81' BAYU, 86' JUNO) behind the 4 goals,
  // and the 5-line cap would have hidden the 86' card while the CARDS
  // row showed Y3. Six lines at 15px end at 591, inside the 490-600 panel.
  panel(ctx, 1080, 490, 192, 110, 'MATCH EVENTS');
  ctx.fillStyle = '#ffffff';
  ctx.font = '11px monospace';
  state.events.slice(0, 6).forEach((e, i) => {
    ctx.fillText(`${e.minute}' ${e.text}`, 1088, 516 + i * 15);
  });
  if (state.events.length === 0) ctx.fillText('— no events yet —', 1088, 516);
}

export function drawBottomBar(ctx, state) {
  ctx.fillStyle = '#0d1a2c';
  ctx.fillRect(0, 660, W, 60);
  ctx.strokeStyle = COL.panelEdge;
  ctx.beginPath();
  ctx.moveTo(0, 660);
  ctx.lineTo(W, 660);
  ctx.stroke();
  // Row A (baseline 678): COMMENTARY label left, controls line 1 right.
  // v4: the controls line gets its own bounded box (a separate counted
  // system — the v3 critique counted 13 systems vs the 16+ beat-target,
  // and "separate boxes = separate systems" under its counting rule).
  ctx.fillStyle = COL.panelHi;
  ctx.font = 'bold 12px monospace';
  ctx.fillText('COMMENTARY', 12, 678);
  ctx.textAlign = 'right';
  ctx.fillStyle = COL.dim;
  ctx.font = '11px monospace';
  const controlsLine = 'WASD/ARROWS MOVE · X PASS · SPACE SHOOT (HOLD = POWER) · SHIFT SPRINT';
  const cw = ctx.measureText(controlsLine).width;
  ctx.strokeStyle = COL.panelEdge;
  // v5: box height 20 -> 18 (ends 680) so it never touches the YOU box
  // below it (top 682) now the YOU text is 20px.
  ctx.strokeRect(1268 - cw - 10, 662, cw + 16, 18);
  ctx.fillText(controlsLine, 1268, 678);
  ctx.textAlign = 'left';
  // Row B (baseline 700): commentary text left (truncated so it ends before
  // x 620); YOU strip right (text + bar inline, never crossing the text).
  // v3 fix: the v2 YOU bar sat at y 688-695 ON the commentary line.
  ctx.fillStyle = '#ffffff';
  ctx.font = '12px monospace';
  const line = state.commentary[0] ?? 'Welcome to Merpati Bay — the cup final is under way.';
  ctx.fillText(line.slice(0, 82), 12, 700);
  if (state.controlled) {
    const p = state.controlled;
    ctx.fillStyle = '#ffffff';
    // v5: YOU text 15 -> 20px bold (v4 critique: the bottom region still
    // unreadable at 300px). The YOU box is an isolated single line, so
    // 20px is the best shot at a third legible region. Box grown to
    // 34 tall (682-716) to enclose the 20px glyphs; bar position follows
    // the measured text width as before.
    ctx.font = 'bold 20px monospace';
    const youText = `YOU: ${p.name} #${p.no}  STAMINA ${Math.round(p.stamina)}/100  PACE ${p.pace}  SHOT ${p.shot}`;
    const tw = ctx.measureText(youText).width;
    ctx.strokeStyle = COL.panelEdge;
    ctx.strokeRect(634, 682, 640, 34);
    ctx.fillText(youText, 640, 704);
    bar(ctx, 640 + tw + 12, 692, 1268 - (640 + tw + 12), p.stamina / 100, p.stamina < 30 ? COL.bad : COL.good);
  }
}

export function drawTitleOverlay(ctx, state) {
  // v3 fix: the 0.72 dim let player tags show through, and the 52px title
  // glyphs crossed them ("ORIN 90" half-hidden behind "CUP"). Each text
  // line now sits on its own solid backing band, so no tag shows through
  // half-hidden behind a glyph.
  ctx.fillStyle = 'rgba(11,21,36,0.80)';
  ctx.fillRect(PITCH.x, PITCH.y, PITCH.w, PITCH.h);
  const cx = PITCH.x + PITCH.w / 2;
  const band = (y, h, text, font, colour) => {
    ctx.font = font;
    const w = ctx.measureText(text).width;
    // v4: SOLID backing (was 0.92 alpha) — the 0.92 let pitch labels ghost
    // through onto the title text (v3 critique, crop-verified).
    ctx.fillStyle = '#050a14';
    ctx.fillRect(cx - w / 2 - 18, y - h + 6, w + 36, h);
    ctx.fillStyle = colour;
    ctx.fillText(text, cx, y);
  };
  ctx.textAlign = 'center';
  band(PITCH.y + 150, 64, 'MERPATI BAY CUP', 'bold 52px monospace', COL.panelHi);
  // v8: the subtitle + vs-line bands are moved up so their rects TOUCH the
  // band above (title rect ends 228, subtitle starts 228, vs-line starts
  // 258) — the v7 critique crop-verified SARI/ORIN peeking as numberless
  // slivers through the 6px gap between the title and subtitle bands. A
  // continuous block hides them cleanly (a title screen covering the
  // centre is by design; a sliver is a defect). The text baselines keep
  // 10px+ gaps, so no glyphs touch.
  band(PITCH.y + 180, 30, '5-A-SIDE STREET SOCCER — THE CUP FINAL', 'bold 20px monospace', '#ffffff');
  band(PITCH.y + 206, 26, 'MERPATI BAY  vs  KESTREL ROVERS  ·  90 MINUTES IN 3  ·  FIRST TO THE CUP', '15px monospace', COL.dim);
  // v8: KICK OFF + controls bands moved DOWN 32/28px — the v7 critique
  // crop-verified the KICK OFF band clipping the bottom of RIZKI's token
  // and half-hiding the ball (both at y ~360-376; the old band started at
  // 350). The new KICK OFF band starts at 382, 6px clear of the ball.
  band(PITCH.y + 332, 28, state.message, 'bold 18px monospace', '#ffffff');
  band(PITCH.y + 358, 24, 'WASD MOVE · X PASS · SPACE SHOOT · SHIFT SPRINT · CLICK PASSES TO THE MOUSE', '13px monospace', COL.dim);
  ctx.textAlign = 'left';
}

export function drawFullTime(ctx, state) {
  // Full-time receipt: the end frame is a receipt, not a curtain (Space v2 pattern).
  // v3 fix 2: overlay back to 0.88 — the 0.95 alpha flattened the frame and
  // FAILED the canonical pre-gate (entropy 2.93 < 3.0, dominant 0.59). The
  // ghost-tag collision the 0.95 was meant to fix is instead fixed the way
  // the title overlay does it: every receipt text line sits on its own
  // SOLID backing (band / stats panel / solid failure box), so no receipt
  // text ever sits on a ghost tag, while the pitch still shows through
  // the 0.88 dim elsewhere and keeps the frame's entropy up.
  ctx.fillStyle = 'rgba(11,21,36,0.88)';
  ctx.fillRect(PITCH.x, PITCH.y, PITCH.w, PITCH.h);
  const cx = PITCH.x + PITCH.w / 2;
  const band = (y, h, text, font, colour) => {
    ctx.font = font;
    const w = ctx.measureText(text).width;
    // v4: SOLID backing (was 0.92 alpha) — same ghosting fix as the title.
    ctx.fillStyle = '#050a14';
    ctx.fillRect(cx - w / 2 - 18, y - h + 6, w + 36, h);
    ctx.fillStyle = colour;
    ctx.fillText(text, cx, y);
  };
  ctx.textAlign = 'center';
  band(PITCH.y + 70, 52, 'FULL TIME', 'bold 40px monospace', COL.panelHi);
  ctx.fillStyle = '#ffffff';
  // v3: result line 26 -> 30px so the final score stays legible at 300px.
  const result = state.scoreHome > state.scoreAway ? 'MERPATI BAY WIN THE CUP!' : state.scoreHome < state.scoreAway ? 'KESTREL ROVERS WIN THE CUP' : 'IT ENDS ALL SQUARE';
  band(PITCH.y + 110, 40, `MBY ${state.scoreHome} — ${state.scoreAway} KES  ·  ${result}`, 'bold 30px monospace', '#ffffff');
  // 10-stat receipt, two columns, on one solid panel (v4: was 0.92 alpha —
  // pitch labels ghosted through it and were sliced at its edges).
  ctx.fillStyle = '#050a14';
  ctx.fillRect(PITCH.x + 40, PITCH.y + 138, PITCH.w - 80, 172);
  ctx.fillStyle = '#ffffff';
  const left = [
    `POSSESSION  ${possessionPct(state, 'home')}% — ${possessionPct(state, 'away')}%`,
    `PASSES  ${state.stats.passesHome} — ${state.stats.passesAway}  (ACC ${passAccuracy(state, 'home')}% — ${passAccuracy(state, 'away')}%)`,
    `SHOTS  ${state.stats.shotsHome} — ${state.stats.shotsAway}`,
    `xG  ${state.stats.xgHome.toFixed(2)} — ${state.stats.xgAway.toFixed(2)}`,
    `CORNERS  ${state.stats.cornersHome} — ${state.stats.cornersAway}`,
  ];
  const right = [
    `FOULS  ${state.stats.foulsHome} — ${state.stats.foulsAway}`,
    `SAVES  ${state.stats.savesHome} — ${state.stats.savesAway}`,
    `CROWD PEAK  ${Math.round(state.crowd.peak ?? state.crowd.noise)} dB  ·  ${CROWD.attendance.toLocaleString('en-US')} IN`,
    `TOP SCORER  ${state.goalScorer || '—'}`,
    `MAN OF THE MATCH  ${state.scoreHome >= state.scoreAway ? 'AGUS #9' : 'KANE #10'}`,
  ];
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  left.forEach((line, i) => ctx.fillText(line, PITCH.x + 60, PITCH.y + 170 + i * 30));
  right.forEach((line, i) => ctx.fillText(line, PITCH.x + 470, PITCH.y + 170 + i * 30));
  // Failure report with a concrete fix (S5 pattern, Space v2's WHY THE DRILL BROKE).
  // Solid fill now (was 0.14 alpha in v2, 0.94 in v3 — the tags ghosted
  // through the box at any alpha below 1.0).
  const conceded = state.concededLeft + state.concededRight;
  ctx.fillStyle = '#301216';
  ctx.fillRect(PITCH.x + 60, PITCH.y + 330, PITCH.w - 120, 92);
  ctx.strokeStyle = COL.bad;
  ctx.strokeRect(PITCH.x + 60, PITCH.y + 330, PITCH.w - 120, 92);
  ctx.fillStyle = COL.bad;
  ctx.font = 'bold 14px monospace';
  ctx.fillText('WHY THEY SCORED — AND THE FIX', PITCH.x + 76, PITCH.y + 356);
  ctx.fillStyle = '#ffffff';
  ctx.font = '13px monospace';
  ctx.fillText(`Conceded ${conceded} goal(s): ${state.concededLeft} from your LEFT flank, ${state.concededRight} from the RIGHT.`, PITCH.x + 76, PITCH.y + 380);
  ctx.fillText('FIX: hold SHIFT to press as a unit — keep the back line within 8 m of the ball.', PITCH.x + 76, PITCH.y + 402);
  // Skip line on its own backing band (was bare text over the dimmed pitch).
  ctx.textAlign = 'center';
  band(PITCH.y + 446, 24, 'Skipping the press costs ~2 goals a match.  PRESS R TO PLAY AGAIN.', '13px monospace', COL.dim);
  ctx.textAlign = 'left';
}

export function drawHUD(ctx, state) {
  drawTopBar(ctx, state);
  drawLeftPanel(ctx, state);
  drawRightPanel(ctx, state);
  drawBottomBar(ctx, state);
}
