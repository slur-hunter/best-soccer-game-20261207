# Merpati Bay Cup — 5-a-side street soccer

[![Bounty](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![Rank](https://make.fun/badge/best-soccer-game-20261207-1600/slur-hunter/best-soccer-game-20261207/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![Reward](https://make.fun/badge/best-soccer-game-20261207-1600/slur-hunter/best-soccer-game-20261207/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)

A complete, original 5-a-side soccer game that plays offline in a desktop
browser from static files. Merpati Bay (blue) vs Kestrel Rovers (red), a
90-minute cup final compressed into 3 real minutes.

## How to play

- **WASD / arrows** — move (you drive the ringed player; control switches to
  whoever has the ball)
- **X** — pass to the furthest-forward teammate; **click** — pass to the
  teammate nearest your mouse
- **SPACE (hold)** — charge a shot, release to shoot (the ball rises; the
  power meter shows 0–100%)
- **SHIFT** — sprint (drains stamina, shown on every player tag)
- **ENTER** — kick off · **R** — restart · **M** — mute

## What is in the game

- A full match that can end: two halves, a clock, a scoreboard, kick-offs
  after every goal, corners, and a full-time receipt with 10 stats plus a
  failure report ("WHY THEY SCORED — AND THE FIX").
- Depth: passing, pressing as a unit (the two nearest defenders press the
  carrier), shooting with power, stamina that drains on sprint and recovers,
  goalkeeper positioning, support runs, tackles and fouls.
- Feel: passes leave a visible trail and a target ring on the receiver,
  shots rise (the ball's shadow shrinks and its height reads `z 18`),
  goals fire a GOAL! banner, a crowd wave, +22 dB of noise and 32 particles.
- Numbers everywhere: clock, score, possession, passes, pass accuracy,
  shots, xG, fouls, corners, saves, ratings, stamina per player, crowd
  noise in dB, wind, momentum.

## Play it

```
node serve.ts
```

Then open http://localhost:8080. No build step, no network request.

## Shots

`?shot=kickoff` title · `?shot=play` mid-match · `?shot=goal` the moment
after a goal · `?shot=fulltime` the full-time receipt. `?seed=N` fixes the
randomness.
