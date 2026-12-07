// capture.mjs — Merpati Bay Cup v1 play test + screenshots.
// Game-specific steps only; the shared harness is imported, never copied.
// Usage: node capture.mjs   (serves game/, plays live, takes 4 screenshots)
import { spawnServer, waitServer, bucket, attach, check, summary, pixelSmoke, sleep, launchChromium, closeAll } from '../capture-harness.mjs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const repo = path.dirname(fileURLToPath(import.meta.url));
const PORT = 8931;
const BASE = `http://localhost:${PORT}`;

const server = spawnServer(repo, PORT);
let browser = null;
try {
  await waitServer(BASE, server);
  browser = await launchChromium();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const b = bucket();
  attach(page, b);

  // --- 1. Kickoff frame (live attract mode) ---
  await page.goto(`${BASE}/index.html?shot=kickoff&seed=1`);
  await sleep(1200);
  check(await page.evaluate(() => window.__game && window.__game.state.mode === 'kickoff'), 'kickoff mode loads');
  check(b.consoleErrors.length === 0, `0 console errors on kickoff (got ${b.consoleErrors.length})`);
  check(b.pageErrors.length === 0, `0 page errors on kickoff (got ${b.pageErrors.length})`);
  check(await pixelSmoke(page, 'kickoff centre'), 'pixel smoke kickoff: centre not uniform');
  await page.screenshot({ path: `${repo}/screenshots/1-kickoff.jpg`, type: 'jpeg', quality: 85 });

  // --- 2. Live play, scenario A: shoot (fresh kickoff, protection window) ---
  await page.goto(`${BASE}/index.html?seed=1`);
  await sleep(800);
  await page.keyboard.press('Enter');
  await sleep(200);
  check(await page.evaluate(() => window.__game.state.mode === 'play'), 'ENTER starts the match (mode=play)');
  const pxOf = (name) => page.evaluate((n) => {
    const s = window.__game.state;
    const p = s.players.find((q) => q.name === n);
    return { x: p.px, y: p.py, hasBall: p.hasBall, ctrl: s.controlled.name };
  }, name);
  const before = await pxOf('RIZKI');
  check(before.hasBall === true, 'RIZKI has the ball at kickoff');
  check(before.ctrl === 'RIZKI', 'RIZKI is the controlled player at kickoff');
  await page.keyboard.down('KeyD');
  await sleep(400);
  await page.keyboard.up('KeyD');
  const moved = await pxOf('RIZKI');
  check(moved.x > before.x + 20, `D moves RIZKI right (${before.x.toFixed(0)} -> ${moved.x.toFixed(0)})`);
  check(await page.evaluate(() => window.__game.state.clock > 0.3), 'match clock ticks');
  await page.keyboard.down('Space');
  await sleep(300);
  const charging = await page.evaluate(() => window.__game.state.shotCharging);
  check(charging === true, 'SPACE charges a shot (shotCharging=true)');
  await page.keyboard.up('Space');
  await sleep(300);
  const p3 = await page.evaluate(() => window.__game.state.stats.shotsHome);
  check(p3 >= 1, `shot registers (shotsHome=${p3})`);

  // --- 3. Live play, scenario B: pass leaves the passer (fresh kickoff) ---
  // The match is live: an interception and a pass-back can return the ball
  // to RIZKI within 700 ms, so a single-instant carrier check is flaky.
  // Sample the carrier every 100 ms and assert the ball left the passer
  // at some point in the window (it did — a pass registers and the ball
  // travels; an interception is a legal outcome).
  await page.goto(`${BASE}/index.html?seed=1`);
  await sleep(800);
  await page.keyboard.press('Enter');
  await sleep(200);
  await page.keyboard.press('KeyX');
  const seen = new Set();
  let passes = 0;
  for (let i = 0; i < 7; i++) {
    await sleep(100);
    const s = await page.evaluate(() => {
      const st = window.__game.state;
      return { passes: st.stats.passesHome, carrier: (st.players.find((q) => q.hasBall) || {}).name ?? 'loose' };
    });
    seen.add(s.carrier);
    passes = s.passes;
  }
  check(passes >= 1, `X pass registers (passesHome=${passes})`);
  check([...seen].some((c) => c !== 'RIZKI'), `pass leaves the passer (carriers seen: ${[...seen].join(', ')})`);

  // --- 4. Live play, scenario C: pass reception in calm (training) mode ---
  // Opponents hold shape and never intercept, so the pass must reach AGUS.
  await page.goto(`${BASE}/index.html?seed=1&calm=1`);
  await sleep(800);
  await page.keyboard.press('Enter');
  await sleep(200);
  await page.keyboard.press('KeyX');
  await sleep(900);
  const p4 = await page.evaluate(() => {
    const s = window.__game.state;
    return { passes: s.stats.passesHome, carrier: (s.players.find((q) => q.hasBall) || {}).name ?? 'loose', ok: s.stats.passOkHome };
  });
  check(p4.carrier === 'AGUS', `calm-mode pass reaches AGUS (carrier=${p4.carrier})`);
  check(p4.ok >= 1, `completed pass counts toward pass accuracy (passOkHome=${p4.ok})`);
  check(b.consoleErrors.length === 0, `0 console errors in live play (got ${b.consoleErrors.length}: ${b.consoleErrors.join(' | ')})`);
  check(b.pageErrors.length === 0, `0 page errors in live play (got ${b.pageErrors.length})`);
  check(b.failedRequests.length === 0, `0 failed requests (got ${b.failedRequests.length})`);
  check(await pixelSmoke(page, 'live play centre'), 'pixel smoke live play: centre not uniform');

  // --- 3. Staged play frame (mid-match, deterministic) ---
  await page.goto(`${BASE}/index.html?shot=play&seed=1`);
  await sleep(1000);
  check(await page.evaluate(() => window.__game.state.scoreHome === 2 && window.__game.state.scoreAway === 1), 'play shot state: score 2-1');
  check(await pixelSmoke(page, 'play centre'), 'pixel smoke play: centre not uniform');
  await page.screenshot({ path: `${repo}/screenshots/2-play.jpg`, type: 'jpeg', quality: 85 });

  // --- 4. Staged goal frame ---
  await page.goto(`${BASE}/index.html?shot=goal&seed=1`);
  await sleep(1000);
  check(await page.evaluate(() => window.__game.state.goalBanner > 0), 'goal shot state: GOAL! banner up');
  check(await pixelSmoke(page, 'goal centre'), 'pixel smoke goal: centre not uniform');
  await page.screenshot({ path: `${repo}/screenshots/3-goal.jpg`, type: 'jpeg', quality: 85 });

  // --- 5. Staged full-time frame ---
  await page.goto(`${BASE}/index.html?shot=fulltime&seed=1`);
  await sleep(1000);
  check(await page.evaluate(() => window.__game.state.mode === 'fulltime'), 'fulltime shot state: mode=fulltime');
  check(await pixelSmoke(page, 'fulltime centre'), 'pixel smoke fulltime: centre not uniform');
  await page.screenshot({ path: `${repo}/screenshots/4-fulltime.jpg`, type: 'jpeg', quality: 85 });

  const code = summary();
  process.exitCode = code;
} finally {
  await closeAll(server, browser);
}
