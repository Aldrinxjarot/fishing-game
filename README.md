# Dawnlight Pier

![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)
![rank](https://make.fun/badge/best-fishing-game-20261213-1200/Aldrinxjarot/fishing-game/rank.svg)
![reward](https://make.fun/badge/best-fishing-game-20261213-1200/Aldrinxjarot/fishing-game/reward.svg)

A quiet dawn fishing game, entered in the make.fun
[best fishing game bounty](https://make.fun/bounty/best-fishing-game-20261213-1200).

## How to play

You have one morning (three minutes) on the pier.

- **Aim** with the mouse or the ←/→ keys. Fish shadows drift under the
  surface — cast where they gather.
- **Cast**: hold click or Space to charge the power meter, release to throw.
  Releasing at the gold mark lands the bobber exactly on your aim.
- **Hook**: watch the bobber. Nibbles ripple first; when it plunges and the
  **!** appears, click or press Space fast.
- **Fight**: hold to reel the fish in, ease off when it surges. The tension
  meter tells the story — red means the line is about to snap.
- **Log & shop**: every catch is weighed, sold, and written into the catch
  log. Spend coins on a better rod (forgives more tension) and shinier bait
  (rarer fish, faster bites) with keys **1** and **2**. Streaks pay a bonus.

Eight species swim here, from the Sunny Perch to the one-in-a-hundred
Golden Koi. Touch works too: tap-hold to charge and reel.

## Approach

One self-contained `game/index.html`: canvas art drawn entirely in code
(dawn sky, glitter path on the water, layered pier, procedural fish),
WebAudio bleeps for cast/plip/bite/reel/catch, no assets and no network.
`main.ts` hands the game in by copying `game/` and `screenshots/` to the
output directory and writing `dossier.json` with the kit's vendored library.
Screenshots are real renders of the game staged through `?shot=` modes.

## Run it

Serve `game/` with any static server and open `index.html`, or just open the
file in a desktop browser. Hand in with:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
