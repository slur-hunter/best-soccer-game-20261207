# Diagnosis — MERPATI BAY CUP v9 → v10 (viewed 8 Dec 2026, ~01:10 WIB)

All four v9 screenshots viewed at full size (1280×720) AND at the 300px
contact-sheet downscales (`.gate-critique/300-*.jpg`). Counts below are MY
own, from the screenshots in this session — not copied from the v9 gate
report (which I read in full and verified where stated).

## Autopsy quotes (~/workspace/build-30nov/autopsy-game.md, read in full)

- Point-and-click "Lentera Terakhir" (entry 01a24d2c): Round 1 **#4,864 of
  8,041, score 467,573** — PASSED every gate leg and still ranked #4,864.
  "A gate PASS has never produced a paid game final for us" (best ever:
  Ember Clash #126 of 7,242, $0).
- Space v2 "STARWARD SALVAGE" (entry 01a24d5b): v1 score 611,267 FLAT
  across R1–R3 (R1 #1,395, R2 #5,173, R3 #4,479). Parent's canonical
  pre-gate run on the SUBMITTED screenshots FAILS two frames: **frame 1
  entropy 2.94 (< 3.0 bar), frame 4 contrast 51.7 (< 60 bar)** — the gate
  report claimed all PASS using a redefined metric.
- Lessons applied here: **L-G1** leader top-10/top-200, min 3, beat-plan
  targets EXCEED the leader's numbers. **L-G2** mock judge MUST be the real
  judge model (z-ai/glm-5.3-flash), blinded, pairwise, both orders, PER
  CRITERION. **L-G3** pixel smoke after every shot; canonical pre-gate
  ONLY; never redefine a metric after a FAIL. **L-G4** ADDITIONS listed
  separately from FIXES. **L-G5** itemized S1/S2 lists per frame.
  **L-G6** totals from a printed `N/N checks passed` line. **L-G7**
  render order: background FIRST, then scene, then HUD. **L-G8** cover +
  one play frame from the LIVE play-through, staged states labelled.

## Leader study (~/workspace/leader-study-log.md TOP 10 STUDY 7 Dec 14:45 WIB
## + ~/workspace/build-30nov/best-soccer-game-20261207/leader-study.md, read in full)

- Judged games are won on visual density + a complete playable game:
  winners show 9–15 visible systems per frame with numbers everywhere;
  the measured leader band is **25+ numbers per frame**.
- The 3 closest past judged games, per-frame counts read from their own
  submitted screenshots: STARWARD SALVAGE v2 (space; S1 13/15/14/13, S2
  ~35/45/40/35; v1 score 611,267 FLAT, R1 #1,395 / R2 #5,173 / R3 #4,479;
  canonical pre-gate FAILs frame 1 entropy 2.94, frame 4 contrast 51.7),
  Lentera Terakhir v3 (point-and-click; S1 15/15/15/14, S2-core 25/30/30/31;
  v2 R1 #4,864 of 8,041, score 467,573), EMBERLEX (word game; round 2
  #7,227 of 9,678, win rate 49.6708%; S1 ~8–10, S2 ~10–12).
- HONEST LIMIT (L-G1 cannot be fully met): none of the three is a top-10
  or top-200 finisher — no live leaders were measurable (blind board, 1
  submission at build start). They are the best-measured judged-game frames
  available; the beat plan EXCEEDS their measured numbers anyway.

## v9 counts — MY OWN, itemized, from the screenshots this session

Counting rule (game-designer skill, strict): a system = one named, visually
bounded functional unit; separate boxes = separate systems; a system in code
but not visible in the frame counts 0. S2 = distinct numeric strings exactly
as rendered. S3 = regions with a SPECIFIC number readable in the 300px
render by a stranger.

### F1 — 1-kickoff.jpg (my count: S1 14, S2 32, S3 2)
S1 (14): (1) top scoreboard header, (2) team sheet, (3) bench, (4) tactics,
(5) pitch, (6) title block, (7) KICK OFF bar, (8) kick-off controls line,
(9) match stats, (10) crowd panel, (11) match events, (12) commentary,
(13) YOU bar, (14) bottom controls strip.
S2 (32, spot-checked): 0–0, 00:00, MIN 0, MOM +0, 27C, 14 KM/H, 12,480,
62 dB, 0.00–0.00, 0–0 shots, 0–0 fouls, 1/4/5/8/9 + 90/78/88/97/97
stamina, 82/79/81/85/88 RTG, 11/14 + 76/74 bench RTG, SUBS 3, 2-1-1,
10 PTS, 50–50%, 0–0 passes, — — —, 0–0 corners, 0–0 saves, Y0 R0–Y0 R0,
97/100, 80 PACE, 74 SHOT.
S3 (2): score "0 – 0" + possession "50 – 50%" only. Everything else is mush
at 300px (verified by viewing the 300px render: only the title and the score
read; the side panels are illegible grey).
CONFIRMED DEFECT: only **8 of 10 tokens** visible — SARI #4 + ORIN #3 are
behind the title block (band spans x~385–920, y~170–235; their formation
spots fall inside it). A stranger counts 8 players for a "5-A-SIDE" game.

### F2 — 2-play.jpg (my count: S1 12, S2 44, S3 2)
S1 (12): (1) top scoreboard header, (2) team sheet, (3) bench, (4) tactics,
(5) pitch, (6) SHOT meter, (7) match stats, (8) crowd panel,
(9) match events, (10) commentary, (11) YOU bar, (12) bottom controls strip.
S2 (44, spot-checked): 2–1, 67:32, 2ND HALF, MIN 67, MOM +12, 1.84–0.97,
7–4 shots, 6–3 fouls, 54–46%, 132–100 passes, 88–81% acc, 5–2 corners,
2–5 saves, Y0 R0–Y0 R0, 12,480, 76 dB, 10 tags (name + stamina 77–96),
5 team-sheet stamina (88/77/86/95/96), 82/79/81/85/88 RTG, SHOT 73%,
FREE 25m, 97/100, 74 PACE, 52 SHOT, 23'/51'/64' events.
S3 (2): score "2 – 1" + possession "54 – 46%" only.
CONFIRMED DEFECT: the ball at SARI's feet touches the SHOT bar's left edge
(graphic-on-graphic; the white ball circle sits on the bar's left edge —
visible at full size in the cluster). "SHOT 73%" text itself is clean.

### F3 — 3-goal.jpg (my count: S1 12, S2 42, S3 3)
S1 (12): (1) top scoreboard header, (2) team sheet, (3) bench, (4) tactics,
(5) pitch, (6) GOAL banner, (7) match stats, (8) crowd panel,
(9) match events, (10) commentary, (11) YOU bar, (12) bottom controls strip.
S2 (42): 3–1, 74:00, MIN 74, MOM +24, 2.41–1.02, 9–5 shots, 7–4 fouls,
55–45%, 151–104 passes, 89–84% acc, 6–2 corners, 2–6 saves, Y0 R0–Y0 R0,
12,480, 96 dB, 5 team-sheet stamina, 82/79/81/85/88 RTG, z 18, 94/100,
80 PACE, 74 SHOT, 23'/51'/64'/74' events.
S3 (3): score "3 – 1" + GOAL banner "MBY 3 – 1 KES" + possession "55 – 45%".
All 10 tokens visible (blue 4 / red 3 just outside the banner's edges) —
the GOAL banner was placed with the care frame 1's title block lacks.

### F4 — 4-fulltime.jpg (my count: S1 16, S2 42, S3 2)
S1 (16): (1) top scoreboard header, (2) team sheet, (3) bench, (4) tactics,
(5) pitch, (6) FULL TIME title band, (7) score band, (8) receipt panel,
(9) failure box, (10) replay line, (11) match stats, (12) crowd panel,
(13) match events, (14) commentary, (15) YOU bar, (16) bottom controls strip.
S2 (42): 3–1, 90:00, MIN 90, MOM +18, 2.86–1.31, 11–6 shots, 9–5 fouls,
56–44%, 198–141 passes, 88–84% acc, 7–3 corners, 3–8 saves, Y1 R0–Y1 R0,
12,480, 88 dB, 96 dB peak, 5 team-sheet stamina, 82/79/81/85/88 RTG,
93/100, 80 PACE, 74 SHOT, 8 m fix, ~2 goals, 23'/51'/64'/74'/81'/86' events.
S3 (2): score "3 – 1" + banner "MBY 3 – 1 KES" only. The receipt numbers
(15px) do not read at 300px.
S5 Y: failure box names the fix ("hold SHIFT to press as a unit — keep the
back line within 8 m of the ball") with a cost ("Skipping the press costs
~2 goals a match").

## Parent findings — VERIFIED by me this session (not taken on trust)

1. **HEAD claim is WRONG.** The v9 gate report claims "Submit commit: HEAD
   48d7b1a". `git rev-parse HEAD` = **f5d42f4**. `git show --stat f5d42f4`:
   one file changed (the gate report, 5 insertions, 2 deletions — it only
   RECORDS 48d7b1a as the submit commit). `git show --stat 48d7b1a`: the
   gate report file added (294 lines). game/ + screenshots/ are identical
   between the two, so the dossier content is the same — but the HEAD claim
   in the report does not match `git rev-parse HEAD`. v10 will record the
   TRUE submit HEAD.
2. **Dossier is STALE.** The v9 gate report claims dossier 896,601 bytes,
   sha `4de66528...`. `out/dossier.json` on disk: **815,750 bytes,
   sha `cfc02b4e7d05fc87f8c4bead688102938a38bdec3afc1ea91f104c9a8a9dce7c`,
   dated 7 Dec 16:17** — it predates the v9 code commit. The dossier on
   disk does NOT match the gate report. v10 regenerates the dossier FRESH
   from the v10 submit HEAD and records its true size + sha256; no stale
   dossier remains in the repo.

## The 3 biggest v9 weaknesses (vs the winner pattern)

### W1 — The HUD collapses at 300px on EVERY frame (C-Q1, 7 critics; S3 2/2/3/2)
At contact-sheet size only the score (30px) and the big title/banners
(40–52px) survive. Every other number — team-sheet stamina 20px, match-stats
values 18px, YOU bar 20px, crowd 13px, commentary 12px, events 11px — renders
at ~2.6–4.7px tall and is undecipherable by a stranger. Two rounds of font
bumps (13→16→18px stats, 11→15→20px YOU/stamina) moved S3 by ZERO. The v6
critic stated it as arithmetic: 14px type renders ~3.3px tall at 300px; only
~40px+ display type survives. This is the CORE v10 fix and it is a REWORK,
not a bump: promote the numbers that matter to DISPLAY size (28–44px) in
every region, and remove/merge the micro-labels that can never read.

### W2 — S1 below the 15+ beat-target on F1/F2/F3 under strict counting (14/12/12)
The play frames have only 12 systems: the pitch holds the action but the
panels are the same five boxes as F1 minus the title overlays. The density is
AT the leader band (9–15), not above it. Lentera v3 hit 15/15/15/14 and
still ranked #4,864 — so 15 is the floor, not the win. v10 adds THREE new
big-panel systems (formation diagram, road-to-the-final, discipline split)
to reach 15+ on the play frames with margin.

### W3 — F1 hides 2 of 10 players behind the title block; F2 ball touches the SHOT bar
A stranger counting players at kickoff sees 8 for a "5-A-SIDE" game. The
frame-3 GOAL banner proves the builder KNOWS how to place a banner clear of
tokens (all 10 visible) — the same care was not applied to frame 1. And the
ball/SHOT-bar touch is the third consecutive frame-2 layering defect (v7
token-hidden, v8 tag-covered, v9 ball-touch): the meter is placed relative
to the carrier but the BALL was never treated as an obstacle. v10 moves the
title block to a top banner + re-seats the kickoff formation (10/10 tokens),
and treats the ball as an obstacle for the meter (min 12px gap).

## BEAT-v9 plan (numbers — v10 must beat v9 on EVERY count)

| Metric | v9 | v10 target |
|---|---|---|
| S1 per frame | 14/12/12/16 | **15+/15+/15+/16+** (formation diagram +1, road-to-final +1, discipline split +1) |
| S2 per frame | 32/44/42/42 | **≥32/44/42/42, NO dip** (new panels add numbers; only duplicate header lines removed) |
| S3 per frame | 2/2/3/2 | **≥3/3/3/3** (DISPLAY numbers 28–44px in every region: score 44, clock 26 bold, stamina 28, possession 24, crowd 28, YOU 28, receipt 20 bold) |
| C-Q1 | N all frames (7 critics) | **Y** — break the streak with the DISPLAY HUD rework |
| C-Q5 F1 | N (2 tokens hidden) | **Y** — 10/10 tokens at kickoff |
| C-Q5 F2 | N minor (ball touches meter) | **Y** — ball ≥12px clear of the meter |
| Pre-gate | PASS 4/4 | PASS 4/4 (canonical tool, v9 AND v10) |
| Play test | 30/30 | **30/30+** (same checks, printed line) |
| Real-model gate | BELUM TERVERIFIKASI | **retry Z.ai → OpenRouter → Gemini → Pollinations**; verdict or plain NOT READY |

### ADDITIONS (v10, separate from fixes — L-G4)
1. **FORMATION diagram panel** (left column bottom, y604–656): mini-pitch
   2-1-1 diagram with all 10 shirt numbers + shape label. A visible system
   the player reads (where the team stands), not a code-only list.
2. **ROAD TO THE FINAL panel** (right column bottom, y604–656): QF 2-0 ·
   SF 3-1 · F 3-1 with big scores — the cup run, in-frame.
3. **DISCIPLINE panel** (right column split): MATCH STATS keeps possession /
   passes / pass acc / shots / corners; new DISCIPLINE box carries fouls /
   saves / xG / cards with a yellow/red card visual. Same rows, two bounded
   boxes — each panel's values grow (18→22px).
4. **DISPLAY HUD**: score 30→44px, clock line 17→26px bold, team-sheet
   stamina 20→28px, possession value 18→24px, crowd noise 13→28px, YOU
   20→28px, receipt lines 15→20px bold, failure-box key numbers 14→16px bold.
5. **Top bar 64→76px** (pitch y78→90, h540→528 — config change; crowd strips
   and bottom bar geometry unchanged) to give the score/clock room.

### FIXES (v10)
1. **Title block → top banner**: the kickoff title becomes a broadcast title
   card across the TOP of the pitch (y~92–170), NOT the centre. Kickoff
   formation re-seated so all 10 tokens are visible (SARI/ORIN moved out
   from under the old block). KICK OFF + controls bands move with it.
2. **Ball as meter obstacle**: `shotMeterRect` takes the ball's drawn position
   and enforces a min 12px gap from the ball's edge (shift right/down).
3. **HEAD + dossier truth**: v10 gate report records the TRUE `git rev-parse
   HEAD`; dossier regenerated FRESH from that HEAD (two runs byte-identical +
   grader-style run); stale `out/dossier.json` deleted and regenerated.
4. **Header de-duplication**: remove the header's duplicate xG + SHOTS/FOULS
   lines (the same strings already live in MATCH STATS — S2 loses 0 distinct
   strings); the corners keep weather/wind + crowd lines only.
