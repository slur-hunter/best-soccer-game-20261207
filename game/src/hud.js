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
  ctx.fillStyle = COL.panelHi;
  ctx.font = 'bold 15px monospace';
  ctx.fillText(`${clockText(state)}  ·  ${state.half === 1 ? '1ST HALF' : '2ND HALF'}  ·  MIN ${matchMinute(state)}`, 640, 54);
  // Momentum bar under the score.
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(560, 58, 160, 4);
  ctx.fillStyle = state.momentum >= 0 ? HOME.colour : AWAY.colour;
  const mw = Math.abs(state.momentum) / 100 * 80;
  ctx.fillRect(state.momentum >= 0 ? 640 : 640 - mw, 58, mw, 4);
  ctx.fillStyle = COL.dim;
  ctx.font = '10px monospace';
  ctx.fillText(`MOMENTUM ${state.momentum >= 0 ? '+' : ''}${state.momentum}`, 640, 14);
  // Weather + wind, top corners of the bar.
  ctx.textAlign = 'left';
  ctx.fillStyle = COL.dim;
  ctx.font = '11px monospace';
  ctx.fillText(`${WEATHER.label} · WIND ${WEATHER.windKmh} KM/H ${WEATHER.windDir}`, 12, 20);
  ctx.fillText(`CROWD ${CROWD.attendance.toLocaleString('en-US')}/${CROWD.capacity.toLocaleString('en-US')} · NOISE ${Math.round(state.crowd.noise)} dB`, 12, 38);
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
    const controlled = state.controlled === p && !state.demo;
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
    ctx.font = 'bold 11px monospace';
    ctx.fillText(`${Math.round(p.stamina)}`, 140, y + 29);
  });
  // Bench: two substitutes with numbers.
  panel(ctx, 8, 388, 192, 92, 'BENCH');
  ctx.fillStyle = '#ffffff';
  ctx.font = '12px monospace';
  ctx.fillText('11 WIRA  FW  RTG 76', 14, 414);
  ctx.fillText('14 DEWI  MF  RTG 74', 14, 434);
  ctx.fillStyle = COL.dim;
  ctx.font = '11px monospace';
  ctx.fillText('SUBS LEFT 3 · NEXT 70\'', 14, 456);
  ctx.fillText('PRESS 1/2 TO SUB', 14, 472);
  // Tactics panel.
  panel(ctx, 8, 490, 192, 110, 'TACTICS');
  ctx.fillStyle = '#ffffff';
  ctx.font = '12px monospace';
  ctx.fillText(`SHAPE ${HOME.formation}`, 14, 516);
  ctx.fillText(`PRESS ${state.demo ? 'AUTO' : 'SHIFT = SPRINT'}`, 14, 536);
  ctx.fillText(`LINE HIGH · OFFSIDE ON`, 14, 556);
  ctx.fillStyle = COL.dim;
  ctx.font = '11px monospace';
  ctx.fillText('PASS X · SHOOT SPACE', 14, 576);
  // Form strip (v2 addition) — one line INSIDE the panel: the v1 version
  // floated below the panel and collided with the south crowd strip.
  ctx.fillStyle = COL.panelHi;
  ctx.font = 'bold 11px monospace';
  ctx.fillText('FORM W W D W L · 10 PTS · 9-4', 14, 592);
}

export function drawRightPanel(ctx, state) {
  panel(ctx, 1080, 78, 192, 300, 'MATCH STATS');
  const rows = [
    ['POSSESSION', `${possessionPct(state, 'home')}% — ${possessionPct(state, 'away')}%`],
    ['PASSES', `${state.stats.passesHome} — ${state.stats.passesAway}`],
    ['PASS ACC', `${passAccuracy(state, 'home')}% — ${passAccuracy(state, 'away')}%`],
    ['SHOTS', `${state.stats.shotsHome} — ${state.stats.shotsAway}`],
    ['CORNERS', `${state.stats.cornersHome} — ${state.stats.cornersAway}`],
    ['FOULS', `${state.stats.foulsHome} — ${state.stats.foulsAway}`],
    ['SAVES', `${state.stats.savesHome} — ${state.stats.savesAway}`],
    ['xG', `${state.stats.xgHome.toFixed(2)} — ${state.stats.xgAway.toFixed(2)}`],
  ];
  rows.forEach(([label, value], i) => {
    const y = 108 + i * 30;
    ctx.fillStyle = COL.dim;
    ctx.font = '11px monospace';
    ctx.fillText(label, 1088, y);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px monospace';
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
  // Match events log.
  panel(ctx, 1080, 490, 192, 110, 'MATCH EVENTS');
  ctx.fillStyle = '#ffffff';
  ctx.font = '11px monospace';
  state.events.slice(0, 5).forEach((e, i) => {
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
  // Commentary ticker.
  ctx.fillStyle = COL.panelHi;
  ctx.font = 'bold 12px monospace';
  ctx.fillText('COMMENTARY', 12, 680);
  ctx.fillStyle = '#ffffff';
  ctx.font = '13px monospace';
  const line = state.commentary[0] ?? 'Welcome to Merpati Bay — the cup final is under way.';
  ctx.fillText(line.slice(0, 92), 12, 700);
  // Controls, right side.
  ctx.textAlign = 'right';
  ctx.fillStyle = COL.dim;
  ctx.font = '11px monospace';
  ctx.fillText('WASD/ARROWS MOVE · X PASS · SPACE SHOOT (HOLD = POWER) · SHIFT SPRINT', 1268, 680);
  ctx.fillText('ENTER START · R RESTART · M MUTE · CLICK = PASS TO MOUSE', 1268, 700);
  ctx.textAlign = 'left';
  // Stamina strip for the controlled player.
  if (state.controlled) {
    const p = state.controlled;
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(`YOU: ${p.name} #${p.no}  STAMINA ${Math.round(p.stamina)}/100  PACE ${p.pace}  SHOT ${p.shot}`, 208, 680);
    bar(ctx, 208, 688, 200, p.stamina / 100, p.stamina < 30 ? COL.bad : COL.good);
  }
}

export function drawTitleOverlay(ctx, state) {
  ctx.fillStyle = 'rgba(11,21,36,0.72)';
  ctx.fillRect(PITCH.x, PITCH.y, PITCH.w, PITCH.h);
  ctx.textAlign = 'center';
  ctx.fillStyle = COL.panelHi;
  ctx.font = 'bold 52px monospace';
  ctx.fillText('MERPATI BAY CUP', PITCH.x + PITCH.w / 2, PITCH.y + 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('5-A-SIDE STREET SOCCER — THE CUP FINAL', PITCH.x + PITCH.w / 2, PITCH.y + 186);
  ctx.fillStyle = COL.dim;
  ctx.font = '15px monospace';
  ctx.fillText('MERPATI BAY  vs  KESTREL ROVERS  ·  90 MINUTES IN 3  ·  FIRST TO THE CUP', PITCH.x + PITCH.w / 2, PITCH.y + 216);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px monospace';
  ctx.fillText(state.message, PITCH.x + PITCH.w / 2, PITCH.y + 300);
  ctx.fillStyle = COL.dim;
  ctx.font = '13px monospace';
  ctx.fillText('WASD MOVE · X PASS · SPACE SHOOT · SHIFT SPRINT · CLICK PASSES TO THE MOUSE', PITCH.x + PITCH.w / 2, PITCH.y + 330);
  ctx.textAlign = 'left';
}

export function drawFullTime(ctx, state) {
  // Full-time receipt: the end frame is a receipt, not a curtain (Space v2 pattern).
  ctx.fillStyle = 'rgba(11,21,36,0.88)';
  ctx.fillRect(PITCH.x, PITCH.y, PITCH.w, PITCH.h);
  const cx = PITCH.x + PITCH.w / 2;
  ctx.textAlign = 'center';
  ctx.fillStyle = COL.panelHi;
  ctx.font = 'bold 40px monospace';
  ctx.fillText('FULL TIME', cx, PITCH.y + 70);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px monospace';
  const result = state.scoreHome > state.scoreAway ? 'MERPATI BAY WIN THE CUP!' : state.scoreHome < state.scoreAway ? 'KESTREL ROVERS WIN THE CUP' : 'IT ENDS ALL SQUARE';
  ctx.fillText(`MBY ${state.scoreHome} — ${state.scoreAway} KES  ·  ${result}`, cx, PITCH.y + 110);
  // 10-stat receipt, two columns.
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
    `CROWD PEAK  ${Math.round(state.crowd.noise)} dB  ·  ${CROWD.attendance.toLocaleString('en-US')} IN`,
    `TOP SCORER  ${state.goalScorer || '—'}`,
    `MAN OF THE MATCH  ${state.scoreHome >= state.scoreAway ? 'AGUS #9' : 'KANE #10'}`,
  ];
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  left.forEach((line, i) => ctx.fillText(line, PITCH.x + 60, PITCH.y + 170 + i * 30));
  right.forEach((line, i) => ctx.fillText(line, PITCH.x + 470, PITCH.y + 170 + i * 30));
  // Failure report with a concrete fix (S5 pattern, Space v2's WHY THE DRILL BROKE).
  const conceded = state.concededLeft + state.concededRight;
  ctx.fillStyle = 'rgba(255,93,93,0.14)';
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
  ctx.fillStyle = COL.dim;
  ctx.font = '13px monospace';
  ctx.fillText('Skipping the press costs ~2 goals a match.  PRESS R TO PLAY AGAIN.', PITCH.x + 76, PITCH.y + 446);
  ctx.textAlign = 'left';
}

export function drawHUD(ctx, state) {
  drawTopBar(ctx, state);
  drawLeftPanel(ctx, state);
  drawRightPanel(ctx, state);
  drawBottomBar(ctx, state);
}
