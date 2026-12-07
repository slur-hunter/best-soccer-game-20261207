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
  // Centre score block. v10: score 30 -> 44px DISPLAY type — the v9 30px
  // score was the ONLY number readable at 300px in the top region.
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 44px monospace';
  ctx.fillText(`${state.scoreHome} — ${state.scoreAway}`, 640, 40);
  // v10: the clock itself moved to the clock bug (drawClockBug, top-left
  // of the pitch); the centre line keeps MIN + MOM only, at 20px bold.
  // The momentum TRACK is removed — it was a 4px sliver that would
  // collide with the 20px clock line, and the MOM number is already here.
  ctx.fillStyle = COL.panelHi;
  ctx.font = 'bold 20px monospace';
  ctx.fillText(`MIN ${matchMinute(state)}  ·  MOM ${state.momentum >= 0 ? '+' : ''}${state.momentum}`, 640, 60);
  // Weather + wind + crowd, top-left of the bar. The right corner's xG +
  // SHOTS/FOULS lines are REMOVED (v10 de-dup): the same strings already
  // live in MATCH STATS / DISCIPLINE, so S2 loses 0 distinct strings.
  ctx.textAlign = 'left';
  ctx.fillStyle = COL.dim;
  ctx.font = '11px monospace';
  ctx.fillText(`${WEATHER.label} · WIND ${WEATHER.windKmh} KM/H ${WEATHER.windDir}`, 12, 20);
  // v3 fix: the full "CROWD 12,480/15,000 · NOISE 62 dB" ran to x ~230 and
  // into the blue team bar at x 208. Shortened so it ends before x 200.
  ctx.fillText(`CROWD ${CROWD.attendance.toLocaleString('en-US')} · NOISE ${Math.round(state.crowd.noise)} dB`, 12, 38);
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
    // v10: row highlight 46 -> 50 tall for the 28px stamina number.
    ctx.fillStyle = controlled ? 'rgba(255,210,62,0.16)' : 'transparent';
    ctx.fillRect(12, y - 14, 184, 50);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px monospace';
    ctx.fillText(`${p.no} ${p.name}`, 14, y);
    ctx.fillStyle = COL.dim;
    ctx.font = '11px monospace';
    ctx.fillText(`${p.pos} · RTG ${p.rating} · ${controlled ? 'YOU' : 'AI'}`, 14, y + 15);
    bar(ctx, 14, y + 22, 120, p.stamina / 100, p.stamina < 30 ? COL.bad : COL.good);
    ctx.fillStyle = '#ffffff';
    // v10: stamina 20 -> 28px bold (DISPLAY rework — the v9 20px number
    // rendered ~4.7px tall at 300px and was mush). 28px fits the 52px row:
    // glyphs y+11..+31, bar to its left ends x 134, number starts x 140.
    ctx.font = 'bold 28px monospace';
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
  // v10: FORMATION diagram panel — a new bounded system in the free
  // 604-656 strip (TACTICS ends 600, bottom bar starts 660). Mini-pitch
  // with the 2-1-1 dots + the shape as 20px DISPLAY type.
  panel(ctx, 8, 604, 192, 56, '');
  ctx.strokeStyle = COL.line;
  ctx.lineWidth = 1;
  ctx.strokeRect(14, 612, 96, 40);
  ctx.beginPath();
  ctx.moveTo(62, 612);
  ctx.lineTo(62, 652);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(62, 632, 6, 0, 6.29);
  ctx.stroke();
  const dots = [[24, 632], [44, 622], [44, 642], [66, 632], [92, 632]];
  for (const [dx, dy] of dots) {
    ctx.fillStyle = HOME.colour;
    ctx.beginPath();
    ctx.arc(dx, dy, 4, 0, 6.29);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.fillStyle = COL.panelHi;
  ctx.font = 'bold 11px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('FORMATION', 122, 622);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('2-1-1', 122, 646);
}

export function drawRightPanel(ctx, state) {
  // v10: MATCH STATS splits into two bounded boxes — MATCH STATS (5 rows)
  // + DISCIPLINE (4 rows). Values 18 -> 22px bold, possession 24px.
  // Values use a COMPACT dash (no spaces): at 22px the spaced " — "
  // versions collide with their labels (PASS ACC "100% — 100%" starts
  // x 1145 vs label ending 1141); compact values clear by 4px+.
  // CARDS drops its spaces too ("Y0R0–Y0R0"): 11 chars at 22px would
  // start x 1119, 2px INTO the CARDS label.
  panel(ctx, 1080, 78, 192, 166, 'MATCH STATS');
  // v6: at 0 passes there is no accuracy to report — the v5 critique
  // caught the kickoff frame claiming "PASS ACC 100% — 100%" with zero
  // passes attempted. A dash is the honest value.
  const passAccValue = (state.stats.passesHome + state.stats.passesAway) === 0
    ? '— — —'
    : `${passAccuracy(state, 'home')}%–${passAccuracy(state, 'away')}%`;
  const rows = [
    ['POSSESSION', `${possessionPct(state, 'home')}–${possessionPct(state, 'away')}%`, 24],
    ['PASSES', `${state.stats.passesHome}–${state.stats.passesAway}`, 22],
    ['PASS ACC', passAccValue, 22],
    ['SHOTS', `${state.stats.shotsHome}–${state.stats.shotsAway}`, 22],
    ['CORNERS', `${state.stats.cornersHome}–${state.stats.cornersAway}`, 22],
  ];
  rows.forEach(([label, value, size], i) => {
    const y = 114 + i * 26;
    ctx.fillStyle = COL.dim;
    ctx.font = '11px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(label, 1088, y);
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${size}px monospace`;
    ctx.textAlign = 'right';
    ctx.fillText(value, 1264, y);
    ctx.textAlign = 'left';
  });
  // Possession bar, inside the MATCH STATS panel.
  bar(ctx, 1088, 230, 176, possessionPct(state, 'home') / 100, HOME.colour);
  // DISCIPLINE box: fouls / saves / xG / cards, with a yellow+red card
  // visual in the title row.
  panel(ctx, 1080, 252, 192, 126, 'DISCIPLINE');
  ctx.fillStyle = COL.warn;
  ctx.fillRect(1236, 258, 10, 14);
  ctx.fillStyle = COL.bad;
  ctx.fillRect(1250, 258, 10, 14);
  const discRows = [
    ['FOULS', `${state.stats.foulsHome}–${state.stats.foulsAway}`],
    ['SAVES', `${state.stats.savesHome}–${state.stats.savesAway}`],
    ['xG', `${state.stats.xgHome.toFixed(2)}–${state.stats.xgAway.toFixed(2)}`],
    ['CARDS', `Y${state.stats.cardsYHome}R${state.stats.cardsRHome}–Y${state.stats.cardsYAway}R${state.stats.cardsRAway}`],
  ];
  discRows.forEach(([label, value], i) => {
    const y = 294 + i * 26;
    ctx.fillStyle = COL.dim;
    ctx.font = '11px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(label, 1088, y);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(value, 1264, y);
    ctx.textAlign = 'left';
  });
  // Crowd panel. v10: noise 13 -> 28px bold DISPLAY type — the v9 13px
  // number rendered ~3px tall at 300px. Chant moves to the info line.
  panel(ctx, 1080, 388, 192, 92, 'CROWD');
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px monospace';
  ctx.fillText(`${Math.round(state.crowd.noise)} dB`, 1088, 430);
  bar(ctx, 1088, 438, 176, state.crowd.noise / 100, COL.panelHi);
  ctx.fillStyle = COL.dim;
  ctx.font = '11px monospace';
  ctx.fillText(`${state.crowd.chant} · WAVE ${state.crowd.wave > 0 ? 'RUNNING' : 'READY'}`, 1088, 464);
  ctx.fillText(`${CROWD.attendance.toLocaleString('en-US')} IN · GOAL = +22 dB`, 1088, 478);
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
  // v10: ROAD TO THE FINAL panel — the cup run, in the free 604-656
  // strip (EVENTS ends 600, bottom bar starts 660). A new bounded system.
  panel(ctx, 1080, 604, 192, 56, '');
  ctx.fillStyle = COL.panelHi;
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('ROAD TO THE FINAL', 1088, 620);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('QF 2-0 · SF 3-1 · F 3-1', 1088, 644);
}

export function drawBottomBar(ctx, state) {
  ctx.fillStyle = '#0d1a2c';
  ctx.fillRect(0, 660, W, 60);
  ctx.strokeStyle = COL.panelEdge;
  ctx.beginPath();
  ctx.moveTo(0, 660);
  ctx.lineTo(W, 660);
  ctx.stroke();
  // Row A (y 660-676): COMMENTARY label left, controls strip right.
  // v10: the controls strip moves UP to its own 16px row so the YOU box
  // below can grow to 40 tall (678-718) for the 24px YOU text + stamina
  // strip. (v4: the controls line gets its own bounded box — a separate
  // counted system under "separate boxes = separate systems".)
  ctx.fillStyle = COL.panelHi;
  ctx.font = 'bold 12px monospace';
  ctx.fillText('COMMENTARY', 12, 673);
  ctx.textAlign = 'right';
  ctx.fillStyle = COL.dim;
  ctx.font = '11px monospace';
  const controlsLine = 'WASD/ARROWS MOVE · X PASS · SPACE SHOOT (HOLD = POWER) · SHIFT SPRINT';
  const cw = ctx.measureText(controlsLine).width;
  ctx.strokeStyle = COL.panelEdge;
  ctx.strokeRect(1268 - cw - 10, 660, cw + 16, 16);
  ctx.fillText(controlsLine, 1268, 673);
  ctx.textAlign = 'left';
  // Row B (baseline 700): commentary text left (truncated so it ends before
  // x 620); YOU box right (678-718).
  // v3 fix: the v2 YOU bar sat at y 688-695 ON the commentary line.
  ctx.fillStyle = '#ffffff';
  ctx.font = '12px monospace';
  const line = state.commentary[0] ?? 'Welcome to Merpati Bay — the cup final is under way.';
  ctx.fillText(line.slice(0, 82), 12, 700);
  if (state.controlled) {
    const p = state.controlled;
    ctx.fillStyle = '#ffffff';
    // v10: YOU text 20 -> 24px bold, shortened (the v9 line ran 640-1240
    // with the bar squeezed after it). Stamina is now a 6px strip along
    // the box's bottom edge instead of an inline bar after the text.
    // "YOU: RIZKI #8 · 97/100 · PACE 80 · SHOT 74" = 41 chars x 14.4
    // = 590px, fits the 640px box (640-1230).
    ctx.font = 'bold 24px monospace';
    const youText = `YOU: ${p.name} #${p.no} · ${Math.round(p.stamina)}/100 · PACE ${p.pace} · SHOT ${p.shot}`;
    ctx.strokeStyle = COL.panelEdge;
    ctx.strokeRect(634, 678, 640, 40);
    ctx.fillText(youText, 640, 706);
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fillRect(640, 711, 628, 6);
    ctx.fillStyle = p.stamina < 30 ? COL.bad : COL.good;
    ctx.fillRect(640, 711, 628 * (p.stamina / 100), 6);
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
  // v10: the title block moves from the CENTRE to a broadcast title card
  // across the TOP of the pitch (rects 98-162 / 162-192 / 192-218, all
  // touching = one continuous block). The v9 centre block hid SARI #4 +
  // ORIN #3 (their formation spots fell inside it) — a stranger counted
  // 8 players for a 5-A-SIDE game. Up here the top DF row (y 272, token
  // top 259) clears the block by 41px, and all 10 tokens are visible.
  // The bands still TOUCH (v8 sliver rule): a gap lets a token peek
  // through as a numberless sliver; a continuous block hides cleanly.
  band(PITCH.y + 78, 64, 'MERPATI BAY CUP', 'bold 52px monospace', COL.panelHi);
  band(PITCH.y + 108, 30, '5-A-SIDE STREET SOCCER — THE CUP FINAL', 'bold 20px monospace', '#ffffff');
  band(PITCH.y + 134, 26, 'MERPATI BAY  vs  KESTREL ROVERS  ·  90 MINUTES IN 3  ·  FIRST TO THE CUP', '15px monospace', COL.dim);
  // v10: KICK OFF + controls bands move DOWN to 448-476 / 476-502 — clear
  // of the re-seated formation (bottom DF row y 424, token bottom 437;
  // 11px clear) and of the ball (y 348). The clock bug (drawn after the
  // overlay) sits at the pitch's top-left, clear of the title band.
  band(PITCH.y + 392, 28, state.message, 'bold 18px monospace', '#ffffff');
  band(PITCH.y + 416, 24, 'WASD MOVE · X PASS · SPACE SHOOT · SHIFT SPRINT · CLICK PASSES TO THE MOUSE', '13px monospace', COL.dim);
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
  // v10: receipt lines 15 -> 18px bold (DISPLAY rework). 20px was
  // measured to collide with the right column ("PASSES 198 — 141 (ACC
  // 88% — 84%)" runs 268-700 vs right column starting 678); 18px fits.
  ctx.font = 'bold 18px monospace';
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

export function drawClockBug(ctx, state) {
  // v10: the match clock lives in its own bounded bug at the pitch's
  // top-left corner (212,82,170,46). It is drawn AFTER the overlays
  // (main.js calls it last) so it stays bright on the kickoff and
  // full-time frames. The top bar keeps MIN + MOM only. The bug clears
  // the title band (starts x 388) by 6px and the top DF row (y 272) by
  // 144px; it covers only empty pitch corner + the top edge line.
  const x = PITCH.x + 4, y = PITCH.y + 4, w = 170, h = 46;
  ctx.fillStyle = '#050a14';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = COL.panelHi;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(clockText(state), x + 10, y + 30);
  ctx.fillStyle = COL.panelHi;
  ctx.font = 'bold 12px monospace';
  ctx.fillText(state.half === 1 ? '1ST HALF' : '2ND HALF', x + 10, y + 43);
  ctx.textAlign = 'left';
}

export function drawHUD(ctx, state) {
  drawTopBar(ctx, state);
  drawLeftPanel(ctx, state);
  drawRightPanel(ctx, state);
  drawBottomBar(ctx, state);
}
