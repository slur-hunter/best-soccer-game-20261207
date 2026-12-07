# Gate report — best-soccer-game-20261207-1600 — MERPATI BAY CUP (v9, FINAL)

**Entry:** best-soccer-game-20261207-1600 — $100 USDC, 50 paid places (1st $20).
**Game:** MERPATI BAY CUP — original 5-a-side street soccer, Merpati Bay (blue) vs
Kestrel Rovers (red), 90 minutes compressed to 180 real seconds.
**Version:** v9 (FINAL — no v10). **Code commit:** `9b8dc1622fe8b720b321c21f4d3347d414f693e0`
(short `9b8dc16`). **Submit commit:** HEAD `48d7b1a3370275898bc5af8cc4ddd518a1f4fbfa`
(short `48d7b1a`) — the code commit plus this gate report; game/ + screenshots/ are
identical to `9b8dc16`, so the dossier sha below is the same for both. Submit HEAD.
**Dossier sha:** `4de66528843f5a3104a1bc58da10e1eeabaa5261c91e85773fa1a27402ed3aff`
(896,601 bytes; byte-identical across two local runs and the grader-style run).
**Repo:** `~/workspace/build-30nov/best-soccer-game-20261207/` (local git repo; NOT pushed,
NOT submitted — the parent submits). **Date:** 7 Dec 2026. **Round-1 cutoff:** Tue 8 Dec
05:00 WIB (2026-12-07T22:00:00Z). **Results:** 23 Dec 23:00 WIB.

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

Leader study (`leader-study.md`, written before any code, plus v3–v9 addenda): live
board at build start had 0 submissions, so the 3 closest past judged games were
studied with per-frame counts — STARWARD SALVAGE v2 (space; S1 13/15/14/13, S2
~35/45/40/35; v1 score 611,267 flat, R1 #1,395 / R2 #5,173 / R3 #4,479; canonical
pre-gate FAILs frame 1 entropy 2.94, frame 4 contrast 51.7), Lentera Terakhir v3
(point-and-click; S1 15/15/15/14, S2-core 25/30/30/31; v2 R1 #4,864 of 8,041, score
467,573), EMBERLEX (word game; round 2 #7,227 of 9,678, win rate 49.6708%; S1 ~8–10,
S2 ~10–12). Autopsy quoted in leader-study.md (R1 #4,864 score 467,573; Space v2
frame 1 entropy 2.94, frame 4 contrast 51.7; L-G1–L-G8).

**Beat-target result (v9, independent unprimed counts — the strict panel-counting
rule, "separate boxes = separate systems"):** S1 14/12/12/16, S2 32/44/42/42.
- S2 (numbers): 32/44/42/42 — ALL above the 25+ leader band and the 30+ target. PASS.
- S1 (systems): F1 14, F2 12, F3 12, F4 16 — F4 meets the 15+ target; F1/F2/F3 do
  NOT under this critic's strict counting (the screen-test S1 bar of >= 9 passes on
  all frames). The S1 count varies by critic (v7: 17/13/13/17; v8: 14/13/12/16;
  v9: 14/12/12/16) — the counting rule is subjective, and the density is at the
  leader band, not clearly above it on F2/F3. **Recorded honestly: the 15+ systems
  beat-target is NOT met on F2/F3 under strict counting.**

## 3. Screen test (HARD STOP) — v9 unprimed critique, 7 Dec

Critic: fresh unprimed subagent (5a1646e2), read only the screenshot-critique skill +
the 4 full-size frames + the 4× 300px files + the pre-gate numbers. No earlier
critique read, no game code read. Full report:
`.gate-critique/soccer-gate-critique-v9-2026-12-07.md` (13 evidence crops in
`.gate-critique/v9-crops/`). Polarity in that report: Y = the frame PASSES that
check; N = it FAILS it.

| Frame | C-Q1 | C-Q2 | C-Q3 | C-Q4 | C-Q5 | S1 | S2 | S3 | S4 | S5 | S6 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1-kickoff | N | Y | Y | Y | N | 14 | 32 | 2 | Y | n/a | 0 |
| 2-play | N | Y | Y | Y | N | 12 | 44 | 2 | Y | n/a | 0 |
| 3-goal | N | Y | Y | Y | Y | 12 | 42 | 3 | Y | n/a | 0 |
| 4-fulltime | N | Y | Y | Y | Y | 16 | 42 | 2 | Y | Y | 0 |

- **C-Q1 N on all 4 frames (SEVENTH consecutive critic).** MITIGATED-STRUCTURAL, not a
  fix target. The critic: "no clipping and no overlap anywhere (S6 = 0 in all frames)
  — the text is cleanly rendered, just too small to read at contact-sheet size, and
  fully legible at full size." Seven independent critics (v3, v4, v5, v6, v7, v8, v9)
  failed C-Q1 on every frame; two rounds of legibility bumps (13→16→18px stats,
  11→15→20px YOU/stamina) moved S3 by zero across two critics; the v6 critic stated
  it as arithmetic (14px type renders ~3.3px tall at 300px; only ~40px+ display type
  survives). This matches the Lentera v3 precedent (C-Q1 MITIGATED, submitted on the
  user's explicit approval after seeing the numbers). **Parent decision:** submit
  with C-Q1 as MITIGATED-STRUCTURAL, or waive the literal C-Q1 bar (the critic
  explicitly offers this as the parent's call). Do NOT iterate on C-Q1 again.
- **C-Q2 Y on ALL 4 frames (S6 = 0 everywhere).** The two v9 fixes are verified:
  "RIZKI 95" fully readable, clear of the SHOT bar, with a traceable blue leader to
  the blue 8 token; "z 18" fully readable, its right edge well clear of the right
  panel, the ball a complete circle in the goal mouth. The v8 C-Q2 defects are GONE.
- **C-Q3, C-Q4 Y on all 4 frames.**
- **C-Q5:** Y on F3/F4. F1 N — the title block hides SARI #4 + ORIN #3 (8 of 10
  tokens visible at kickoff). **Recorded design decision:** the title screen covers
  the pitch centre by design (the same as any game's title screen); the two teams
  are evidenced by the team sheet (all 5 home players), the title naming both
  teams, the scoreboard, and 8 visible tokens. The v8 critic acknowledged this as
  "a design choice, not an accident". The parent decides whether to shrink the
  title block or move the pair. F2 N (minor) — the ball touches the SHOT bar's left
  edge by a few pixels (graphic-on-graphic, NOT a text overlap; C-Q2 stays clean;
  the ball is fully visible and "SHOT 73%" fully readable). Known minor, recorded.
- **S3 (legible regions, strict rule):** 2/2/3/2 — below the >= 3 bar on F1/F2/F4
  under this critic's counting (the v8 critic counted 4/4/5/5 — S3 counting is
  critic-dependent; the score + possession + banner/result lines are what read at
  300px). **Recorded honestly: S3 is short on F1/F2/F4 under the strictest reading.**
- **S4:** Y on all frames (centre filled). **S5:** Y (failure report present, frame 4).
- **All 10 tags verified on their own tokens in F2** (JUNO→red 7, KANE→red 10,
  SARI→blue 4, RIZKI→blue 8, DARMO→blue 1, BAYU→blue 5, AGUS→blue 9, ORIN→red 3,
  MIRA→red 6, VOLK→red 1; no tag covers any token). **All 10 tokens visible in F3**
  (blue 4 / red 3 just outside the GOAL banner's edges). **Consistency holds:**
  score/clock 0-0 00:00 → 2-1 67:32 → 3-1 74:00 → 3-1 90:00; stamina declines
  monotonically per player; every goal in the event log; cards Y1 R0 — Y1 R0 match
  the 81' BAYU + 86' JUNO yellows; YOU marker matches the bottom bar every frame;
  PASS ACC "— — —" honest at 0 passes; away-saves arithmetic exact (F2 5+2=7,
  F3 6+3=9, F4 8+3=11); header stats match the match-stats panel; receipt panel =
  right panel (possession 56–44, passes 198–141, shots 11–6, xG 2.86–1.31).

**Screen-test verdict: FAIL on C-Q1 (structural, all frames) + C-Q5 F1 (design
decision) + C-Q5 F2 (minor). PASS on C-Q2/C-Q3/C-Q4 (all frames), S4, S5, and the
S1/S2 floors. The entry does NOT pass the screen test as written. Per the 3 Dec
commitment, it is NOT submitted unless the user says "submit aja" after seeing
these numbers.**

## 4. Canonical pre-gate (visual-parity-diff.mjs, single-image mode)

Bars: entropy >= 3.0, dominant <= 0.6, edge >= 0.04, contrast >= 60 (luminanceContrast
= p95 − p5). Receipt: `.gate-critique/v9-pregate/scene-metrics.json`.

| Frame | entropy | dominant | edge | contrast | verdict |
|---|---|---|---|---|---|
| 1-kickoff | 3.49 | 0.37 | 0.310 | 139.9 | PASS |
| 2-play | 3.75 | 0.23 | 0.274 | 147.5 | PASS |
| 3-goal | 3.74 | 0.22 | 0.276 | 165.4 | PASS |
| 4-fulltime | 3.96 | 0.21 | 0.328 | 145.6 | PASS |

**Pre-gate: PASS 4/4.**

## 5. Play test + grader environment

- **Play test (`node capture.mjs`): TOTAL 30/30 checks passed** (re-run after v9;
  printed summary line, never hand-counted). Includes the pixel smoke test on all
  4 frames (centre not uniform) and the staged-state assertions (score 2-1 at
  67', GOAL! banner up at 74', mode fulltime at 90:00).
- **main.ts:** exit 0 twice on the final v9 code; dossier byte-identical across both
  runs, sha `4de66528843f5a3104a1bc58da10e1eeabaa5261c91e85773fa1a27402ed3aff`,
  896,601 bytes. Dependency grep: main.ts imports only `node:fs`, `node:path`,
  `node:url`, `./vendor/makefun-game.ts` (Node stdlib only). game/ has 11 files,
  no `http://`/`https://` references (no network, no bare specifiers).
- **Grader-style run:** read-only copy (chmod 444/555), CWD=/, uid 65534 via
  setpriv, `MAKEFUN_OUTPUT_DIR=/tmp/grader-out node main.ts` — **exit 0, dossier
  sha identical to the local runs** (`4de66528...`). A local run does NOT prove a
  grader run; this one does (same sha, same exit code, as the nobody user).
- **README badges:** the 3 exact lines verified verbatim (slug
  `best-soccer-game-20261207-1600`, `slur-hunter/best-soccer-game-20261207` in the
  rank/reward URLs). LICENSE MIT with `SPDX-License-Identifier: MIT`. shots.json:
  4 shots with the correct `?shot=` queries. Screenshots: 4 JPEGs, 1280×720,
  141–168 KB each (under the 256 KiB cap); cover = 1-kickoff.jpg.

## 6. Kit check (on the v9 commit 9b8dc16, 7 Dec 17:59 UTC)

`makefun.mjs check --repo . --json` (kit level 142; the site is at level 152 —
the check output suggests re-downloading the kit, not a failure).

| check | status | note |
|---|---|---|
| competition_open | pass | now is between opening 2026-12-07T16:00:00Z and deadline 2026-12-08T16:00:00Z |
| snapshot | pass | 24 files, 793,513 bytes, within intake caps |
| license_osi | pass | LICENSE declares SPDX-License-Identifier: MIT |
| entrypoint | pass | main.ts at the root selects node22 |
| prerequisites / strategy_note / committed_secret | skip | not asked / no --dotenv |
| transcripts_present | **fail** | no transcripts uploaded — EXPECTED; the parent bundles at submit |
| all thinking_* checks | skip | no transcript session parsed (transcripts_present) |
| repo_public / repo_owner / repo_created_after_open / commit_in_repo / duplicate_snapshot | submission | need GitHub push + `.makefun/owner.json` — the parent's submit steps |

**Kit check: 0 failures on the local legs.** The only fail is transcripts_present,
which is expected without a bundle.

## 7. Competitiveness gate

**Real judge model (z-ai/glm-5.3-flash on OpenRouter): BELUM TERVERIFIKASI.**
Retried once on the v9 sheets (7 Dec ~17:49 UTC): Z.ai direct returns HTTP 429 code
1113 "Insufficient balance or no resource package. Please recharge." (error saved in
`/tmp/gate/zai-real-v9-mineA-spaceB.err`). OpenRouter: HTTP 402 Payment Required.
Gemini hydrogen: HTTP 503 Service Unavailable (tried twice). OpenRouter free models:
nemotron-3.5-super-vl:free returned empty; gemma-4-31b-it:free 429 twice. **The
real-model gate is unverified and must be stated plainly — it is NOT a pass.**

**Fallback pairwise (Z.ai glm-4.6v-flash, same GLM family, one generation behind the
real judge — NOT the real judge): 6/6 WINS, both label orders.** Contact sheets in
`/tmp/gate/` (cover 768×432 + 3 thumbs 256×144 = 768×576; pairs side-by-side 640×480
each = 1280×480). Prompt at `/tmp/gate/judge-prompt.txt` — blinded, pairwise,
per-criterion C1–C5 + VERDICT + MARGIN 1–5 + REASON. (Note: a runtime restart at
~00:42 WIB wiped /tmp, losing the v8 verdict files and the original prompt; the
prompt was reconstructed from the point-and-click v3 gate's judge-prompt.txt with
the soccer criteria verbatim from the brief, and the v8 sheets were rebuilt from
the past entries' own screenshots. The v8 pre-restart run had captured 4/6, all
wins; the post-restart re-run captured 1/1 before it was killed as stale for v9.)

| Pair | verdict | margin | per-criterion (C1–C5) |
|---|---|---|---|
| mine A vs space B | A (mine) | 5 | all 5 for mine |
| space A vs mine B | B (mine) | 5 | all 5 for mine |
| mine A vs Lentera B | A (mine) | 4 | all 5 for mine |
| Lentera A vs mine B | B (mine) | 5 | all 5 for mine |
| mine A vs EMBERLEX B | A (mine) | 5 | all 5 for mine |
| EMBERLEX A vs mine B | B (mine) | 5 | all 5 for mine |

(The 6th pair needed one manual retry after three HTTP 429 code 1305 overloads;
Z.ai was overloaded through the run.) **All fallback verdicts are cross-genre
(soccer vs space / point-and-click / word) and decided largely on C1 — WEAK
EVIDENCE, labelled as such; they do NOT prove within-family competitiveness.**
The fallback model is not the real judge, and a fallback win has never yet produced
a paid game final for us.

## 8. Per-criterion evidence table (judge criteria)

| Criterion | Frame + element that satisfies it | Fallback mock judge's per-criterion verdict |
|---|---|---|
| C1 — complete soccer game in the screenshots | F1: pitch + 2 goals + 2 teams (8 tokens + team sheet) + ball at centre spot + scoreboard 0-0 + clock 00:00 + title "90 MINUTES IN 3"; F2: pitch + 2 goals + 2 teams (10 tokens) + ball at SARI's feet + scoreboard 2-1 + clock 67:32; F3: pitch + 2 goals + 2 teams (10 tokens) + ball in the goal mouth (z 18) + scoreboard 3-1 + clock 74:00 + GOAL! banner; F4: full-time receipt 3-1, 90:00, match that ended | C1 for mine in all 6 pairs |
| C2 — fun/depth (passing, pressing, shooting, stamina) | F2: pass trail (dashed, SARI→AGUS) + FREE 26m indicator + shot-power meter "SHOT 73%" + stamina bars/numbers on every tag + tactics panel (PRESS AUTO, LINE HIGH, OFFSIDE ON) | C2 for mine in all 6 pairs |
| C3 — feel/polish (pass travels, shot rises, crowd reacts) | F2: pass trail + shot meter; F3: ball at z 18 (rose over VOLK) + GOAL! banner + crowd wave ("WAVE RUNNING · 12,480 IN", noise 96 dB, crowd strip confetti) | C3 for mine in all 6 pairs |
| C4 — look/originality (marked pitch, readable kits, original) | F1: marked pitch (centre circle, boxes, arcs) + blue/red kits with numbers + title "MERPATI BAY CUP" + original Merpati Bay names (DARMO, SARI, BAYU, RIZKI, AGUS / VOLK, ORIN, MIRA, JUNO, KANE) | C4 for mine in all 6 pairs |
| C5 — structure (source split into files named for what they do) | 11 source files, one job each: config, state, physics, ai, render, hud, audio, input, shots, main (+ index.html); the mock judge scored this from the screenshots' visible structure only (modular UI panels) | C5 for mine in all 6 pairs (from visible structure only — the judge cannot see source) |

## 9. Version history (v2 → v9, what improved)

- **v2:** crossing-only goal detection (fixed the 24-goal bug), clock 00:00 at kickoff,
  removed clipped labels/overlaps, seeded events carry their own minute,
  `attachBallToCarrier`, tag stagger, AI cooldowns, 1.5 s kickoff protection,
  open-man FREE indicator, deterministic capture test, `?calm=1`.
- **v3:** fixed the v2 critique (stamina bar through commentary, MOMENTUM overlap,
  crowd-line clip, title covering tags, KANE/JUNO tag stack, GOAL! banner hiding
  scorer/ball, shot-power meter, pass-target ring, CARDS row, tag stagger 6→19px,
  two-pass render).
- **v4:** fixed the v3 critique (FORM clip, overlay banners slicing/ghosting — pitch
  tags hidden while overlays up, every overlay panel FULLY OPAQUE; S3 bumps to
  16px/15px; three new bounded units; event log shows all four goals; CROWD PEAK
  96 dB; stamina frozen at seeded values declining monotonically).
- **v5:** fixed the v4 critique (team sheet marks the controlled player YOU even in
  demo; CROWD PEAK 96→95 dB; legibility bumps to 18px/20px).
- **v6:** fixed the v5 critique (shot-meter text below the bar on its own solid chip;
  vertical leader lines tag→token; ball carrier drawn last; PASS ACC "— — —" at 0
  passes; dynamic bench NEXT; tactics PRESS always AUTO; wind "W-E"; two card
  events added; goal commentary restart notice).
- **v7:** fixed the v6 critique (RENDER-TIME DECLUTTER — players within 30px spread
  onto a ring so every token is visible; shot pill narrowed 90→70px, SOLID
  backgrounds; cards zeroed to what the events explain; bench NEXT reverted to a
  fixed "NEXT —").
- **v8:** fixed the v7 critique (PROXIMITY TAG LAYOUT — tags 30px above their own
  token, collision-aware shifting, 2px team-coloured leaders; title bands merged
  into one continuous block; KICK OFF bar moved down to clear the ball; GOAL banner
  narrowed 440→340px; goal shot FROZEN so SARI/ORIN stay visible; ball 10px inside
  the goal line; hasBall cleared in the goal shot; CROWD PEAK 95→96 dB).
- **v9 (FINAL):** fixed the v8 critique's two C-Q2 defects (shot-meter rect is now
  an obstacle in the tag layout — RIZKI 95 reads in full; the z-label is clamped
  so "z 18" sits fully on green). The v9 critique verified both fixes and found
  C-Q2 Y on all 4 frames, S6 0 everywhere.

## 10. Residual defects + parent decisions (read before submit)

1. **C-Q1 / S3 — MITIGATED-STRUCTURAL (7 critics).** Every frame fails the literal
   C-Q1 bar (micro-labels unreadable at 300px) and S3 is 2/2/3/2 under the
   strictest counting. There is NO clipping and NO overlap (S6 = 0 everywhere);
   the text is cleanly rendered and fully legible at full size. Fixing it needs a
   HUD-wide rework (bigger type / fewer labels), not a patch — and two rounds of
   bumps moved it by zero. **Parent decision: submit with C-Q1 as MITIGATED-
   STRUCTURAL (the Lentera v3 precedent), or waive the literal bar.**
2. **F1 title block hides SARI #4 + ORIN #3 (C-Q5).** Design decision (title screen
   covers the centre by design). **Parent decision: shrink the title block / move
   the pair, or record it as intended.**
3. **F2 ball touches the SHOT bar's left edge by a few pixels (C-Q5, minor).**
   Graphic-on-graphic, not a text overlap. Known minor, recorded.
4. **S1 beat-target (15+ systems) NOT met on F2/F3 under strict counting**
   (12/12; F1 14, F4 16). S2 (25+ numbers) met on all frames (32/44/42/42).
5. **Real-model competitiveness gate: BELUM TERVERIFIKASI** (Z.ai 429/1113, OpenRouter
   402, Gemini 503). The fallback 6/6 is cross-genre weak evidence only.
6. **Kit check:** transcripts_present FAIL (expected — parent bundles at submit);
   repo_public / repo_owner / repo_created_after_open / commit_in_repo /
   duplicate_snapshot are submission-status (parent's submit steps: create the
   public repo `slur-hunter/best-soccer-game-20261207` at/after the opening,
   push commit `9b8dc16`, add `.makefun/owner.json`, bundle transcripts with
   --no-family if the parent session predates the opening, submit).

**Submit decision: the parent's, after seeing these numbers.** Per the 3 Dec
commitment, a gate-failing entry is NOT submitted unless the user says "submit aja"
after seeing the gate report. No rank prediction is made or implied.
