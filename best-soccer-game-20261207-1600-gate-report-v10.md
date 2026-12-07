# Gate report — best-soccer-game-20261207-1600 — MERPATI BAY CUP (v10)

**Entry:** best-soccer-game-20261207-1600 — $100 USDC, 50 paid places (1st $20).
**Game:** MERPATI BAY CUP — original 5-a-side street soccer, Merpati Bay (blue) vs
Kestrel Rovers (red), 90 minutes compressed to 180 real seconds.
**Version:** v10 (FIX iteration on unsubmitted v9). **Code commit:**
`215cca691b81925392c3c5ccf1e71ecdec9ed4e0` (short `215cca6`).
**Submit commit:** `09d71e5e366bb134abcf181c75c6dcea5b16c35a` (short `09d71e5`) —
the commit adding this report. Game/ + screenshots/ are identical to
`215cca6`, so the dossier sha below is the same for both. Submit HEAD. **Dossier sha:**
`c44b46ad9066556443a7a0b75252b0e9fe9b463710903c7db56f429c260030ba`
(964,599 bytes; byte-identical across two local runs and the grader-style run).
**Repo:** `~/workspace/build-30nov/best-soccer-game-20261207/` (local git repo; NOT pushed,
NOT submitted — the parent submits). **Date:** 8 Dec 2026 01:55 WIB (7 Dec 18:55 UTC).
**Round-1 cutoff:** Tue 8 Dec 05:00 WIB (2026-12-07T22:00:00Z). **Results:** 23 Dec 23:00 WIB.

**Why v10 exists:** the user, after seeing the v9 gate numbers at 8 Dec 01:04 WIB,
said "benerin dulu, baru sbmt" — fix first, then submit. v10 fixes the v9 FAIL
items (HUD legibility rework, F1 title hiding 2 tokens, F2 ball vs SHOT bar,
S1 15+ every frame). The v9 gate report's claim "v9 is the FINAL build — no v10"
is superseded by that decision.

**No rank prediction anywhere in this report.** A practice score proves the code runs;
it never predicts the final rank (prediction ledger 0 correct of 11).

## 1. Rank key + tie-break (from competition.yaml, verbatim mechanics)

Rank key: judge win rate — a Bradley-Terry fit over every game of the final heat; the
highest win rate wins. The judge is z-ai/glm-5.3-flash on OpenRouter, pairwise, no ties,
each game two calls (one in each label order); a call with no verdict gives each 0.5.
The first criterion on which the two entries differ decides, unless a later one differs
by much more. The judge answers with a short reason, a verdict naming A or B, and a
margin from 1 (by a hair) to 5 (overwhelmingly better).
Judge criteria in order: (1) a complete soccer game, shown in screenshots of the game
itself: a pitch, two goals, two teams, a ball, a scoreboard and a clock, with a match
that can end; (2) fun and depth — passing, pressing, shooting and stamina that reward
shaping a move rather than chasing the ball; (3) feel and polish — a pass that travels,
a shot that rises, and a crowd that reacts to the ball crossing the line; (4) look and
originality — a pitch with marked areas, readable kits, a ball that reads at speed, and
a scoreboard; a copy of an existing commercial game loses to an original one;
(5) structure — the source split into files with one clear job each, named for what
they do.
Tie-break (exact ties on win rate): more playoff games won between the tied entries,
then earlier receipt. Final-heat cut: the top 200 on the development leaderboard hold
the final heat's 200 seats; below the cut, an entry plays no final game and is never
paid. 4 blind rounds; round 1 cutoff 2026-12-07T22:00:00Z (8 Dec 05:00 WIB), round 2
2026-12-08T04:00:00Z (11:00 WIB), round 3 2026-12-08T10:00:00Z (17:00 WIB), final
2026-12-08T16:00:00Z (23:00 WIB). Missing round 1 does not lose the final.

## 2. BEAT-TARGET (TOP 10 STUDY, 7 Dec 14:45 WIB — a NUMBER, not an adjective)

Judged games are won on visual density + a complete playable game. Winners show 9–15
visible systems per frame with numbers everywhere; the measured leader band is 25+
numbers per frame (point-and-click's builder set 15+ and ranked #4,864 — BELOW the
leader). **This entry's targets, which must EXCEED the leader: 15+ visible systems per
frame AND 25+ numbers per frame on EVERY screenshot, a complete playable soccer game,
and a pairwise competitiveness-gate WIN vs the top-3 past games.**

Leader study (`leader-study.md`, written before any code, plus v3–v10 addenda): live
board at build start had 0 submissions, so the 3 closest past judged games were
studied with per-frame counts — STARWARD SALVAGE v2 (space; S1 13/15/14/13, S2
~35/45/40/35; v1 score 611,267 flat, R1 #1,395 / R2 #5,173 / R3 #4,479; canonical
pre-gate FAILs frame 1 entropy 2.94, frame 4 contrast 51.7), Lentera Terakhir v3
(point-and-click; S1 15/15/15/14, S2-core 25/30/30/31; v2 R1 #4,864 of 8,041, score
467,573), EMBERLEX (word game; round 2 #7,227 of 9,678, win rate 49.6708%; S1 ~8–10,
S2 ~10–12). Autopsy quoted in leader-study.md (R1 #4,864 score 467,573; Space v2
frame 1 entropy 2.94, frame 4 contrast 51.7; L-G1–L-G8).

**Beat-target result (v10, counts critic's independent counts — the strict panel-counting
rule, "separate boxes = separate systems"):** S1 18/16/16/20, S2 38/51/47/53, S3 5/5/5/5.
- S1 (systems): 18/16/16/20 — the 15+ beat-target is MET on every frame (v9: 14/12/12/16,
  missed on F1/F2/F3). Margin on F2/F3 is 1, and critic counting varies ±2, so this is
  met-without-margin, not exceeded. The three new bounded systems (clock bug, FORMATION
  panel, ROAD TO THE FINAL panel) + the DISCIPLINE split are what carry it.
- S2 (numbers): 38/51/47/53 — ALL above the 25+ leader band and the 30+ target. PASS.
  (v9: 32/44/42/42 by that critic's count. Counting conventions differ between critics;
  the counts critic read the v9 gate report's counting conventions to keep S1/S2
  comparable, and notes v9 restated under its rule is 15/13/13/17, not 14/12/12/16 —
  so it was NOT fully unprimed on method. Recorded honestly.)
- S3 (readable regions at 300px): 5/5 on all four frames (v9: 2/2/3/2). Every region
  now carries a readable specific number: header score, left stamina, centre clock
  bug, right possession/crowd, bottom YOU bar. This is the DISPLAY rework working.

## 3. Screen test (HARD STOP) — v10 unprimed critiques, 8 Dec

THREE independent fresh critics ran on the v10 frames (full size + 300px + crops).
All three FAIL the entry on C-Q1. The counts below are the third critic's (the only
one that returned counts); the C-Q verdicts are all three critics'.

Critic 1 (fresh subagent, read only the screenshot-critique skill + 4 full-size frames
+ 4× 300px files + 2 crops + pre-gate numbers; no history, no expected answer).
Full text in the handoff to the parent; key lines:
`frame: 1-kickoff | C-Q1 N — side-panel fine print unreadable at 300px | C-Q2 Y | C-Q3 Y | C-Q4 Y | C-Q5 Y → FAIL`
`frame: 2-play | C-Q1 N — side-panel fine print unreadable at 300px | C-Q2 Y | C-Q3 Y | C-Q4 Y | C-Q5 Y → FAIL`
`frame: 3-goal | C-Q1 N — side-panel fine print unreadable at 300px | C-Q2 N — right-touchline label clipped to "z 18" | C-Q3 Y | C-Q4 Y | C-Q5 Y → FAIL`
`frame: 4-fulltime | C-Q1 N — side-panel fine print unreadable at 300px | C-Q2 Y | C-Q3 Y | C-Q4 Y | C-Q5 Y → FAIL`
Overall: FAIL. It confirms both v9 defects fixed (F1 title: all 10 tokens visible;
F2 ball/meter: visible gap in the 3x crop).

Critic 2 (fresh subagent, same images + a third crop of the F3 ball label; full report
`.gate-critique/v10/critique-report.md`):
`1-kickoff | C-Q1 N — side panels unreadable at 300px | C-Q2 Y | C-Q3 Y | C-Q4 Y | C-Q5 Y → FAIL (C-Q1)`
`2-play | C-Q1 N — side panels + in-pitch name tags unreadable at 300px | C-Q2 Y | C-Q3 Y | C-Q4 Y | C-Q5 Y → FAIL (C-Q1)`
`3-goal | C-Q1 N — side panels + player tags unreadable at 300px | C-Q2 Y | C-Q3 Y | C-Q4 Y | C-Q5 N — stray yellow "z 18" label above the ball → FAIL (C-Q1 + C-Q5)`
`4-fulltime | C-Q1 N — stats box + red fix box + side panels unreadable at 300px | C-Q2 Y | C-Q3 Y | C-Q4 Y | C-Q5 Y → FAIL (C-Q1)`
Overall: FAIL. It confirms the headline elements survive at 300px in every frame
(score, clock, title/banners, YOU bar) and both v9 defects fixed. Its F3 C-Q5 N:
"z 18" reads as a leftover debug label (no player named Z, no #18 on either team
sheet) — "Remove it."

Critic 3 (counts; full report `.gate-critique/v10/critique-report-2nd-pass.md`):
`1-kickoff | C-Q1 N — 11-13px micro-labels unreadable at 300px | C-Q2 Y | C-Q3 Y | C-Q4 Y | C-Q5 Y → FAIL (C-Q1)`
`2-play | C-Q1 N — 11-13px micro-labels unreadable at 300px | C-Q2 Y | C-Q3 Y | C-Q4 Y | C-Q5 Y → FAIL (C-Q1)`
`3-goal | C-Q1 N — 11-13px micro-labels unreadable at 300px | C-Q2 Y | C-Q3 Y | C-Q4 Y | C-Q5 Y → FAIL (C-Q1)`
`4-fulltime | C-Q1 N — 11-13px micro-labels unreadable at 300px | C-Q2 Y | C-Q3 Y | C-Q4 Y | C-Q5 Y → FAIL (C-Q1)`
Overall: FAIL (C-Q1 only). It DISAGREES with critics 1–2 on the "z 18" label, with
evidence: the label is the ball's HEIGHT, not a player (shots.js sets the goal-shot
ball z = 18; physics.js — "z is the ball's height"; render.js draws the z-label
clamped to the pitch, the v9 fix); a 6x crop shows "z 18" fully on green, clear of
the right panel; the v9 critic verified this exact label clean. "A stranger may find
'z 18' cryptic, but cryptic is not a layering, depth, shadow, or perspective defect."

| Frame | C-Q1 | C-Q2 | C-Q3 | C-Q4 | C-Q5 | S1 | S2 | S3 | S4 | S5 | S6 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1-kickoff | N | Y | Y | Y | Y | 18 | 38 | 5 | Y | n/a | 0 |
| 2-play | N | Y | Y | Y | Y | 16 | 51 | 5 | Y | n/a | 0 |
| 3-goal | N | Y | Y | Y | Y | 16 | 47 | 5 | Y | n/a | 0 |
| 4-fulltime | N | Y | Y | Y | Y | 20 | 53 | 5 | Y | Y | 0 |

**C-Q1 N on all 4 frames (EIGHTH, NINTH and TENTH consecutive critics).** MITIGATED-STRUCTURAL,
not a fix target in this round: the DISPLAY rework moved S3 from 2/2/3/2 to 5/5/5/5 — the
numbers now read at 300px in every region — but the literal C-Q1 bar ("EVERY HUD label
legible") still fails on the 11–13px micro-labels alone (player names/positions, tactics
lines, bench rows, commentary, events rows, stats labels, controls lines, F2 name tags).
11px type renders ~2.6px tall at 300px; no HUD with 9 stat rows + events + tactics in
192px panels can make every label legible at that size. Three rounds of bumps (13→16→18px
stats, 11→15→20px YOU/stamina, now 44px score / 28px clock+stamina+crowd / 24px YOU /
22px stats) moved S3 by +3 regions and left C-Q1 failing on words alone. The v9 report
already labelled this MITIGATED-STRUCTURAL (Lentera v3 precedent); the waiver now covers
far less than it did at v9 (words only, not numbers). **Recorded honestly: the 15+
systems beat-target IS met, S3 IS 5/5, and the screen test as written still FAILS on
C-Q1.** No critic waived it; the decision is the parent's/user's.

**"z 18" (F3) — two critics flag it, one defends it, label unchanged from v9.** Critic 1:
C-Q2 N ("truncated at the pitch/panel boundary"). Critic 2: C-Q5 N ("stray debug label,
remove it"). Critic 3: C-Q5 Y with code + crop evidence (label complete, fully on green,
ends ~18px before the panel; verified by the builder's own 6x crop
`.gate-critique/v10/crop-f3-ball-label.png`). The builder's own inspection: the string
"z 18" is complete by construction (`z ${Math.round(b.z)}`), clamped inside the pitch
(the v9 fix), and the crop shows it whole. No code change was made for it in v10 — it
is the same element that PASSED C-Q2/C-Q5 in v9. Removing it would also remove the
"C3 — shot rises" evidence the judge criteria ask for. Recorded as a disagreement
between critics, not a verified defect; parent decides whether it is a design call.

**Other notes (not defects):** F2 ball sits on the rim of SARI's blue #4 disc between
the red #10/#7 discs — carrier ambiguous at a glance (both critics note it; not a
C-Q5 fail). F1/F4 pitch very dark/dimmed in non-play states — tokens near-invisible
at 300px. YOU bar sits flush against the right edge (digits fully visible).

## 4. Canonical pre-gate (visual-parity-diff.mjs, single-image mode)

Bars: entropy >= 3.0, dominant <= 0.6, edge >= 0.04, contrast >= 60 (luminanceContrast
= p95 − p5). Receipt: `.gate-critique/v10-pregate/scene-metrics.json`. The v9 receipt
was re-run fresh on the preserved v9 PNGs (`.gate-critique/v9-pregate-v10run/`) and
reproduces the recorded v9 numbers EXACTLY (3.49/3.75/3.74/3.96) — the tool is
deterministic and the v9 table below is a fresh re-run, not a copy.

| Frame | v9 entropy | v10 entropy | v9 dominant | v10 dominant | v9 edge | v10 edge | v9 contrast | v10 contrast | verdict |
|---|---|---|---|---|---|---|---|---|---|
| 1-kickoff | 3.49 | 3.68 | 0.37 | 0.35 | 0.310 | 0.331 | 139.9 | 161.0 | PASS |
| 2-play | 3.75 | 3.93 | 0.23 | 0.22 | 0.274 | 0.300 | 147.5 | 175.0 | PASS |
| 3-goal | 3.74 | 3.96 | 0.22 | 0.21 | 0.276 | 0.308 | 165.4 | 185.4 | PASS |
| 4-fulltime | 3.96 | 4.13 | 0.21 | 0.20 | 0.328 | 0.365 | 145.6 | 182.8 | PASS |

**Pre-gate: PASS 4/4 on v10 (and 4/4 on the v9 re-run).** Every metric improved on
every frame vs v9: entropy +0.17…+0.22, dominant −0.01…−0.02, edge +0.021…+0.037,
contrast +19.9…+37.2.

## 5. Play test + grader environment

- **Play test (`node capture.mjs`): TOTAL 30/30 checks passed** (printed summary line,
  never hand-counted). Includes the pixel smoke test on all 4 frames (centre not uniform)
  and the staged-state assertions (score 2-1 at 67', GOAL! banner up at 74', mode
  fulltime at 90:00). Live play: ENTER starts, D moves RIZKI, SPACE charges a shot,
  X pass registers and leaves the passer, calm-mode pass reaches AGUS; 0 console /
  page / request errors.
- **Ball-vs-meter gap (v10 fix, verified two ways):** live-state probe
  (`/tmp/probe-meter.mjs`, same 1000ms window as capture): carrier SARI drawn at
  (529.9, 251.1), ballDraw (543.9, 259.1), ball right edge 551.9, meter left edge
  563.9 — **gap exactly 12px** (target >= 12). Pixel check on the capture: orange
  fill starts x 567 (meter backing left edge 566), consistent with the probe.
- **main.ts:** exit 0 twice on the v10 code commit `215cca6`; dossier byte-identical
  across both runs, sha `c44b46ad9066556443a7a0b75252b0e9fe9b463710903c7db56f429c260030ba`,
  964,599 bytes. Dependency grep: main.ts imports only `node:fs`, `node:path`,
  `node:url`, `./vendor/makefun-game.ts` (Node stdlib only). game/ has 11 files; no
  network references in game/ or main.ts (serve.ts has localhost-only dev-server refs).
- **Grader-style run:** read-only copy (world-readable, no write), CWD=/, uid 65534 via
  setpriv, `MAKEFUN_OUTPUT_DIR=/tmp/grader-v10-out node /tmp/grader-v10/main.ts` —
  **exit 0, dossier sha identical to the local runs** (`c44b46ad...`). A local run does
  NOT prove a grader run; this one does (same sha, same exit code, as the nobody user).
  (First attempt failed on unreadable perms — the copy was 440 root-only; fixed to
  world-readable + read-only, which is the grader's /bot shape.)
- **README badges:** the 3 exact lines verified verbatim (slug
  `best-soccer-game-20261207-1600`, `slur-hunter/best-soccer-game-20261207` in the
  rank/reward URLs). LICENSE MIT with `SPDX-License-Identifier: MIT`. shots.json:
  4 shots with the correct `?shot=` queries. Screenshots: 4 JPEGs, 1280×720,
  159,054 / 152,123 / 156,533 / 183,938 bytes (155/149/153/180 KiB, under the 256 KiB
  cap); cover = 1-kickoff.jpg.

## 6. Kit check (on the v10 code commit 215cca6, 8 Dec 01:55 WIB)

`makefun.mjs check --repo . --json` (kit level 142; the site is at level 154 — the
check output suggests re-downloading the kit, not a failure; past submits succeeded
on older kits — parent decides at bundle time).

| check | status | note |
|---|---|---|
| competition_open | pass | now is between opening 2026-12-07T16:00:00Z and deadline 2026-12-08T16:00:00Z |
| snapshot | pass | 26 files, 884,222 bytes, within intake caps |
| license_osi | pass | LICENSE declares SPDX-License-Identifier: MIT |
| entrypoint | pass | main.ts at the root selects node22 |
| prerequisites / strategy_note / committed_secret | skip | not asked / no --dotenv |
| transcripts_present | **fail** | no transcripts uploaded — EXPECTED; the parent bundles at submit |
| all thinking_* checks | skip | no transcript session parsed (transcripts_present) |
| repo_public / repo_owner / repo_created_after_open / commit_in_repo / duplicate_snapshot | submission | need GitHub push + `.makefun/owner.json` — the parent's submit steps |

**Kit check: 0 failures on the local legs.** The only fail is transcripts_present,
which is expected without a bundle. NOTE: this run was on the code commit `215cca6`;
the submit commit adds only this gate report, so the snapshot grows by one .md file
and stays within caps. The stale v9 dossier (815,750 bytes, sha `cfc02b4e...`,
dated 7 Dec 16:17) was deleted and regenerated fresh from v10 — no stale dossier
remains in the repo.

## 7. Competitiveness gate

**Real judge model (z-ai/glm-5.3-flash on OpenRouter): BELUM TERVERIFIKASI.** Retried
on the v10 sheets (8 Dec ~01:30 WIB): Z.ai direct returns HTTP 429 code 1113
"Insufficient balance or no resource package. Please recharge." (error saved in
`/tmp/gate/zai-real-v10-mineA-spaceB.err`). OpenRouter: HTTP 402 Payment Required
(`/tmp/gate/or-real-v10-mineA-spaceB.err`). Gemini hydrogen: HTTP 503 Service
Unavailable (`/tmp/gate/gem-real-v10-mineA-spaceB.err`). Pollinations was NOT
attempted — it needs a public image URL and is not the real judge model either.
**The real-model gate is unverified and must be stated plainly — it is NOT a pass.**

**Fallback pairwise (Z.ai glm-4.6v-flash, same GLM family, one generation behind the
real judge — NOT the real judge): 5/6 verdicts, ALL WINS, both label orders captured
where returned.** Contact sheets in `/tmp/gate/` (cover 768×432 + 3 thumbs 256×144 =
768×576; pairs side-by-side 640×480 each = 1280×480; v10 sheets built by
`build-sheets-v10.py` from the v10 screenshots). Prompt at `/tmp/gate/judge-prompt.txt`
— blinded, pairwise, per-criterion C1–C5 + VERDICT + MARGIN 1–5 + REASON.

| Pair | verdict | margin | per-criterion (C1–C5) |
|---|---|---|---|
| mine A vs space B | A (mine) | 5 | all 5 for mine |
| space A vs mine B | B (mine) | 5 | all 5 for mine |
| mine A vs Lentera B | A (mine) | 4 | all 5 for mine |
| Lentera A vs mine B | B (mine) | 5 | all 5 for mine |
| mine A vs EMBERLEX B | — | — | NO VERDICT after 9 attempts (3 runs × 3, all HTTP 429 code 1305 overload) |
| EMBERLEX A vs mine B | B (mine) | 5 | all 5 for mine |

**All fallback verdicts are cross-genre (soccer vs space / point-and-click / word) and
decided largely on C1 — WEAK EVIDENCE, labelled as such; they do NOT prove
within-family competitiveness.** The fallback model is not the real judge, and a
fallback win has never yet produced a paid game final for us. The 6th pair was
retried twice more after the first run (run 2 + a targeted 3-attempt retry) — Z.ai
stayed overloaded (1305) through all 9 attempts.

## 8. Per-criterion evidence table (judge criteria)

| Criterion | Frame + element that satisfies it | Fallback mock judge's per-criterion verdict |
|---|---|---|
| C1 — complete soccer game in the screenshots | F1: pitch + 2 goals + 2 teams (10 tokens, all visible) + ball at centre spot + scoreboard 0-0 + clock 00:00 (clock bug) + title "90 MINUTES IN 3"; F2: pitch + 2 goals + 2 teams (10 tokens) + ball at SARI's feet + scoreboard 2-1 + clock 67:33; F3: pitch + 2 goals + 2 teams (10 tokens) + ball in the goal mouth (z 18) + scoreboard 3-1 + clock 74:00 + GOAL! banner; F4: full-time receipt 3-1, 90:00, match that ended | C1 for mine in all 5 captured pairs |
| C2 — fun/depth (passing, pressing, shooting, stamina) | F2: pass trail (dashed, SARI→AGUS) + FREE 27m indicator + shot-power meter "SHOT 73%" + stamina bars/numbers on every tag + tactics panel (PRESS AUTO, LINE HIGH, OFFSIDE ON) + YOU bar with PACE/SHOT | C2 for mine in all 5 captured pairs |
| C3 — feel/polish (pass travels, shot rises, crowd reacts) | F2: pass trail + shot meter; F3: ball at z 18 (rose over VOLK) + GOAL! banner + crowd wave ("WAVE RUNNING · 12,480 IN", noise 96 dB, crowd strip confetti) | C3 for mine in all 5 captured pairs |
| C4 — look/originality (marked pitch, readable kits, original) | F1: marked pitch (centre circle, boxes, arcs) + blue/red kits with numbers + title "MERPATI BAY CUP" + original Merpati Bay names (DARMO, SARI, BAYU, RIZKI, AGUS / VOLK, ORIN, MIRA, JUNO, KANE) + clock bug + formation diagram | C4 for mine in all 5 captured pairs |
| C5 — structure (source split into files named for what they do) | 11 source files, one job each: config, state, physics, ai, render, hud, audio, input, shots, main (+ index.html); the mock judge scored this from the screenshots' visible structure only (modular UI panels) | C5 for mine in all 5 captured pairs (from visible structure only — the judge cannot see source) |

## 9. Version history (v9 → v10, what changed)

- **v10 (this build):** HUD DISPLAY rework (score 44px, clock-bug panel, stamina 28px,
  stats 22/24px split into MATCH STATS + DISCIPLINE, crowd 28px, YOU 24px, receipt
  18px bold); title block centre → top banner + kickoff formation tucked in (all 10
  tokens visible); ball as shot-meter obstacle (≥ 12px gap, live-probed); FORMATION
  diagram + ROAD TO THE FINAL panels (new bounded systems); header de-dup; momentum
  track removed. S1 14/12/12/16 → 18/16/16/20, S2 32/44/42/42 → 38/51/47/53,
  S3 2/2/3/2 → 5/5/5/5. C-Q1 still N (10th critic). Dossier regenerated fresh.
- **v9:** shot-meter obstacle in tag layout; z-label clamped to pitch. Gate FAIL
  (C-Q1 all frames, 7th critic; S1 14/12/12/16; F1 title hides 2 tokens; F2 ball
  touches SHOT bar; real-model gate unverified; fallback 6/6). NOT submitted.

## 10. Residual defects + parent decisions (read before submit)

1. **C-Q1 / S3 — MITIGATED-STRUCTURAL (10 critics).** Every frame fails the literal
   C-Q1 bar on the 11–13px micro-labels alone; S3 is now 5/5 (the numbers read).
   There is NO clipping and NO overlap (S6 = 0 everywhere); the text is cleanly
   rendered and fully legible at full size. **Parent decision: submit with C-Q1 as
   MITIGATED-STRUCTURAL (the Lentera v3 precedent), or waive the literal bar.**
2. **"z 18" label (F3) — critics disagree (2 flag, 1 defends with evidence).**
   Unchanged from v9 (where it passed). Label is the ball's height, complete and
   unclipped by crop evidence. **Parent decision: keep (design call), restyle, or
   remove — removing it also removes the "shot rises" evidence.**
3. **S1 beat-target (15+ systems) MET on all frames** (18/16/16/20) but margin 1
   on F2/F3 under critic counting variance (±2). S2 (25+ numbers) met on all frames
   (38/51/47/53).
4. **Real-model competitiveness gate: BELUM TERVERIFIKASI** (Z.ai 429/1113, OpenRouter
   402, Gemini 503). The fallback 5/6 (6th pair no verdict after 9× 1305) is
   cross-genre weak evidence only.
5. **Kit check:** transcripts_present FAIL (expected — parent bundles at submit);
   repo_public / repo_owner / repo_created_after_open / commit_in_repo /
   duplicate_snapshot are submission-status (parent's submit steps: create the
   public repo `slur-hunter/best-soccer-game-20261207` at/after the opening,
   push the submit commit, add `.makefun/owner.json`, bundle transcripts with
   --no-family if the parent session predates the opening, submit).
6. **HEAD + dossier truth (v9 lesson, fixed):** this report records the TRUE code
   commit `215cca6` above; the submit commit is the commit adding this report
   (filled in by the follow-up commit). The dossier was regenerated FRESH from
   v10 (964,599 bytes, sha `c44b46ad...`) — the stale v9 dossier is gone.

**Submit decision: the parent's, after seeing these numbers.** Per the 3 Dec
commitment, a gate-failing entry is NOT submitted unless the user says "submit aja"
after seeing the gate report. No rank prediction is made or implied.

**NOT READY — NO REVIEWER VERDICT**
