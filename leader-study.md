# Leader Study — best-soccer-game-20261207-1600

Studied 7 Dec 2026, ~23:15 WIB, before any code was written.

## Autopsy quotes (~/workspace/build-30nov/autopsy-game.md, read in full)

- Point-and-click "Lentera Terakhir" (entry 01a24d2c): Round 1 **#4,864 of 8,041,
  score 467,573** — PASSED every gate leg and still ranked #4,864. "A gate PASS
  has never produced a paid game final for us" (best ever: Ember Clash #126 of
  7,242, $0).
- Space v2 "STARWARD SALVAGE" (entry 01a24d5b): v1 score 611,267 FLAT across
  R1–R3 (R1 #1,395, R2 #5,173, R3 #4,479). Parent's canonical pre-gate run on
  the SUBMITTED screenshots FAILS two frames: **frame 1 entropy 2.94 (< 3.0
  bar), frame 4 contrast 51.7 (< 60 bar)** — the gate report claimed all PASS
  using a redefined metric.
- Lessons quoted: **L-G1** leader MUST be top-10/top-200, min 3 entries, every
  beat-plan target MUST EXCEED the leader's measured number. **L-G2** mock
  judge MUST be the real judge model (z-ai/glm-5.3-flash), blinded, pairwise,
  both orders, scored PER CRITERION. **L-G3** pixel smoke test after every
  shot; canonical pre-gate ONLY; never redefine a metric after a FAIL.
  **L-G4** v2 lists ADDITIONS separately from FIXES; fixes-only v2 goes back.
  **L-G5** itemized S1/S2 lists per frame. **L-G6** totals from a printed
  `N/N checks passed` line, never hand-counted. **L-G7** render order:
  background fill FIRST, then scene, then HUD/panels. **L-G8** cover + one
  play frame from the LIVE play-through, staged `?shot=` states labelled.

## Live board for THIS competition

- GET /api/competitions/best-soccer-game-20261207-1600 (7 Dec 23:05 WIB):
  status=open, **submissionCount=1**, blind rounds — no rank, score, or entry
  list is visible anywhere. GET .../rounds/sample (band 51–100) returned
  `{"round":null,"from":51,"to":100,"entries":[]}`. The 1 submission's artifact
  is not downloadable (scores withheld, no entry list). **Zero live leaders
  are measurable.** Per the brief, the study below therefore covers every
  live leader there is (none visible) PLUS the top 3 entries of the closest
  past judged game competitions — STARWARD SALVAGE v2 (space game),
  Lentera Terakhir v3 (point-and-click), EMBERLEX (word game) — named here,
  each with per-frame counts read from their submitted screenshots.
- HONEST LIMIT (L-G1 cannot be fully met): none of these three is a top-10
  or top-200 finisher — Space v2's final round 4 was still unjudged at study
  time (cutoff 19:00 WIB 7 Dec), Lentera v2 ranked #4,864, EMBERLEX round 2
  #7,227 of 9,678. They are the best-measured judged-game frames available,
  and the beat plan EXCEEDS their measured numbers anyway. No leader number
  is invented.

## Entry 1 — STARWARD SALVAGE v2 (space game, best-space-exploration-game-20261204-1200)

- Entry 01a24d5b, submitted 7 Dec 04:55 WIB. v1 R1 #1,395 / R2 #5,173 / R3
  #4,479, score 611,267 FLAT. Screenshots read at contact-sheet size from
  ~/workspace/build-30nov/best-space-exploration-game-20261204-1200/screenshots/.
- Frame 1 (title): **S1 13, S2 ~35.** Top HUD (SOL 6 OF 7, 4,820 cr, FUEL
  54/100, HULL 78%), CONTRACTS panel (4 jobs), CARGO MANIFEST (3 lines with
  multiplications), DISCOVERY LOG, FITTED UPGRADES, STAR MAP, DECISION panel
  (costed A/B/C), big title banner, controls footer, painted scene (ship +
  station). Numbers in all 5 regions. Weakness: title eats the centre.
- Frame 2 (play): **S1 15, S2 ~45.** Same HUD + panels, plus RAIDER INBOUND
  banner, planet VERMILION PRIME (centre focal point), ship mid-flight,
  raider BLACKJACK nameplate (224 px · 150 px/s · HITS 0 · HULL 100), ore
  field, mining readout (MINING ORE 4.0/s · +48 u). What makes it strong:
  the threat is a visible character with numbers, not a text label; the
  centre is a painted planet, never empty.
- Frame 3 (salvage): **S1 14, S2 ~40.** Adds DERELICT VAULT banner (+620 cr),
  STORM 62% warning, and the red WHY THE DRILL BROKE failure-report panel
  with a concrete fix (fit DRILL Mk II, 600 cr, +80% rate, 40 kN rating;
  lost 1 drill bit · 180 cr · 0.6 sol). The failure report is a system the
  player can act on — the S5 pattern.
- Frame 4 (end): **S1 13, S2 ~35.** Full debrief receipt: HAUL VALUE 6,256
  cr, SALVAGE BREAKDOWN (3 lines), RUN RECEIPT (6 stat lines), ROUTE 2,640
  km (4 legs), SALVAGE GRADE A, NEXT — SOL 8 teaser, failure report kept.
  What makes it strong: the end screen is a receipt, not a curtain.
- Measured weakness (parent canonical pre-gate): frame 1 entropy 2.94 FAIL,
  frame 4 contrast 51.7 FAIL — density alone does not clear the pre-gate;
  dark frames need bright panels.

## Entry 2 — Lentera Terakhir v3 (point-and-click, best-point-and-click-game-20261206-2000)

- Entry 01a25054, submitted 7 Dec 18:47 WIB. v2 R1 #4,864 of 8,041, score
  467,573. v3 screen-test numbers (parent-verified gate report):
  **S1 15/15/15/14, S2-core 25/30/30/31**, S3 5/5 all frames, S4 PASS, S5
  PASS (win fix costed: "Skipping it costs 3 trips and ~2 min of storm
  time"), S6 PASS. Pre-gate (canonical): entropy 4.18/4.42/4.53/4.32,
  contrast 122.2/116.9/126.7/140.1 — all pass.
- What makes it strong: frame 4 is 14 systems (not a collapsed receipt);
  the end frame keeps top-HUD numbers + side panels visible around the
  summary, so it does not collapse to one region like Space v1's end frame
  did. Frame 4 S1 is 14, not 15 — the 15+ beat-target was met on frames 1–3
  only (honest note from the builder; a frame below target is a FAIL, not a
  footnote — L-G4).
- Mock judge (OpenRouter nemotron free, NOT the real judge): v3 beat
  Starward 5-0 and EMBERLEX 5-0 in both orders, but cross-genre — weak
  evidence. The real-model competitiveness gate is still NOT met for v3.
  Lesson: cross-genre wins prove recognisability, not competitiveness.

## Entry 3 — EMBERLEX (word game, emberlex-word-game-bounty)

- Round 2 #7,227 of 9,678, win rate 49.6708%. Contact sheet read from
  ~/workspace/build-30nov/point-and-click-v3-gate-scratch/.gate/emberlex-sheet.jpg.
- Cover: a modal (how-to + START — 90 SECONDS) over a dimmed letter board.
  **S1 ~8, S2 ~10** (TIME 90, SCORE 0, BEST 0, heat tiers COLD x1 / WARM x2 /
  HOT x3 / BURNING x4, x1 multiplier). Play frames: 25-letter board, word
  list, UNDO/HINT buttons, 5x COMBO banner, ROUND OVER 971 receipt.
  **S1 ~10, S2 ~12** on play frames.
- What makes it weak vs the other two: the cover hides the game behind a
  modal (the board is dimmed, not played); numbers live in one corner
  (TIME/SCORE/BEST) and the board has no per-tile numbers; the end frame is
  a single number (971) with no breakdown. It is the density floor of this
  family: ~8–10 systems, ~10–12 numbers. Its round-2 rank #7,227 is what
  that density buys.

## Family patterns (from ~/workspace/leader-study-log.md, TOP 10 STUDY 7 Dec 14:45 WIB)

- Judged games are won on visual density + a complete playable game.
  Winners show 9–15 visible systems per frame with numbers everywhere; the
  measured leader band is **25+ numbers per frame** (point-and-click's
  builder set 15+ and ranked #4,864 — BELOW the leader).
- Space v2: 13–15 systems, ~35–45 numbers — the strongest measured frames
  in the family. Lentera v3: 14–15 systems, 25–31 numbers. EMBERLEX: 8–10
  systems, ~10–12 numbers — the floor.
- End frames collapse: Space v1 end frame was S1 4 / S2 ~12 / S3 1/5 (a
  void); Space v2 fixed it with a full receipt (S1 13). An end frame must
  be a receipt, not a curtain.
- Scores go FLAT between rounds when nobody iterates (Space 611,267 flat
  R1–R3; EMBERLEX 49.6708% flat). v1 → screen test → v2 is mandatory.

## BEAT-TARGET (from the TOP 10 STUDY in ~/workspace/leader-study-log.md, 7 Dec 14:45 WIB)

**15+ visible systems per frame AND 25+ numbers per frame on EVERY
screenshot, a complete playable soccer game (pitch, two goals, two teams,
ball, scoreboard, clock, a match that can end), and a pairwise
competitiveness-gate WIN vs the top-3 past games.** A frame below 15 systems
or 25 numbers goes back for more density, never forward.

## BEAT-THE-LEADERS plan (this entry vs the three studied)

Targets are numbers. Every frame must beat the leader frame it matches:

1. **Systems per frame: 16+ on every frame** (Space v2: 13–15; Lentera v3:
   14–15; EMBERLEX: 8–10). Top scoreboard (score + clock + half + momentum),
   MATCH STATS panel (possession/shots/passes), TEAM SHEET panel (5 players
   × rating + stamina), CROWD panel (attendance + noise + chant), TACTICS
   panel (formation + press + shape), COMMENTARY ticker, CONTROLS footer,
   SHOT POWER meter, PASS TARGET indicator, player name tags, stamina strip,
   painted pitch (markings, two goals, two teams, ball), crowd stands,
   weather + wind readout, referee card tracker, substitution bench.
   16 systems minimum, counted from the screenshot, not from code.
2. **Distinct numbers per frame: 30+** (Space v2: ~35–45; Lentera v3:
   25–31; EMBERLEX: ~10–12). Clock 67:23, score 2-1, possession 54%,
   shots 7-4, passes 132-98, stamina 87/100 per player, ratings 78–92,
   crowd 12,480, noise 84 dB, momentum +12, wind 14 km/h, fouls 6-3,
   corners 5-2, xG 1.84-0.97, shot power 73%, pass accuracy 88%.
   End frame must carry 10+ stat lines (Space v2 end: 6 + route + grade)
   so it beats the leader even on the receipt frame.
3. **Regions with a legible number: 5 of 5 on every frame** (Space v2: 5/5
   play, Lentera v3: 5/5 all). The end frame keeps the scoreboard + stats
   panels visible around the FULL-TIME receipt, so it does not collapse to
   one region.
4. **Centre filled on every frame.** The pitch (two goals, two teams, ball,
   markings) occupies the centre third; the goal frame shows a GOAL! banner
   over the pitch, not a modal hiding it (EMBERLEX's cover-modal defect).
5. **Failure report with a concrete fix on the end frame** (Space v2's WHY
   THE DRILL BROKE pattern): "WHY THEY SCORED — your left back was 12 m
   out of position; FIX: hold SHIFT to press as a unit, keep the back line
   within 8 m" with the cost (2 goals conceded from the left).
6. **Judge criterion 1 (complete soccer game, shown in screenshots): every
   screenshot shows the pitch + two goals + two teams + ball + scoreboard +
   clock.** The leader frames do this with panels; this entry does it with
   the game itself — the pitch is the centre, the scoreboard is always on
   screen, the clock always ticks.
7. **Judge criterion 2 (fun/depth): passing, pressing, shooting, stamina
   that reward shaping a move.** Passes are aimed (mouse target), pressing
   is a unit action (SHIFT), shooting has a power meter and rises, stamina
   drains on sprint and recovers — all visible as numbers (stamina bars,
   pass accuracy, shot power).
8. **Judge criterion 3 (feel/polish): a pass that travels (ball trail +
   receiver highlight), a shot that rises (ball shadow shrinks, arc
   number), a crowd that reacts (noise dB jumps, stand wave, GOAL! banner
   + confetti).** Every effect is paired with a visible state change that
   freezes in a screenshot (game-feel PRO gate: juice without a static
   trace does not count).
9. **No flat-round defect:** v1 → screen test → v2 with recorded
   improvements (brief block 6). The entry is never submitted as v1.

## Screen-test targets (brief block 2)

S1 >= 16 systems (floor 9; leader median not measurable — blind board,
"target belum terverifikasi, floor 9 dipakai" per the skill, target set to
16 by the beat plan above). S2 >= 5 distinct numbers (target 30+). S3 >= 3
of 5 regions (target 5 of 5). S4 centre filled. S5 failure report present.
S6 0 overlap/clip at 300 px. Pre-gate: entropy >= 3.0, dominant <= 0.6,
edge >= 0.04, contrast >= 60.

## Forced-read citations (Check 1d-b)

- game-designer: screen gate S1 >= 9 systems AND >= leader median, S2 >= 5
  numbers, S3 >= 3 of 5 regions, S6 0 overlap/clip at 300px; "a system that
  exists in code but is not visible in the frame counts 0"; render order
  background fill FIRST, then scene, then HUD/panels (Lentera v1 defect).
- game-feel: tiers small trauma 0.10–0.20, medium 0.30–0.50 with hit-stop
  0.04–0.06 s and 6–12 particles, large 0.70–1.00 with hit-stop 0.10–0.15 s
  and 20–40 particles; "juice that only feels when played is worth 0 in
  judging — every effect paired with a visible state change".
- grader-environment: grader runs bare node:22-slim (digest de170b39...),
  Node stdlib only, CWD=/, uid 65534, 60 s; "A local run on this VM does
  NOT prove a grader run" (7 Dec news-image incident: PIL import failed
  at line 12 before main() ran, rejected TWICE).
- node-stdlib-rendering: 5x7 bitmap font, CHAR_W = 6; Canvas class with
  textWidth true advance = length * CHAR_W * scale; also-on lines
  width-guarded to x <= 1000; encodePNG via zlib.deflateSync level 9.
- autopsy-game.md: quoted above (R1 #4,864 score 467,573; Space v2 frame 1
  entropy 2.94, frame 4 contrast 51.7; L-G1–L-G8).
- leader-study-log.md: TOP 10 STUDY 7 Dec 14:45 WIB — judged games won on
  visual density, 25+ numbers per frame leader band; Space/Lentera/EMBERLEX
  flat-score pattern; point-and-click 15+ target ranked #4,864.
