# LUMEN — Maze Runner

A polished, single-file browser maze game. No dependencies, no build step, no sound.

## How to run

Open `index.html` in any modern browser (double-click it, or serve the folder):

```bash
# optional local server
npx serve .
# or
python3 -m http.server 8000
```

## Features

- **Procedurally generated mazes** — recursive-backtracker generation with loop
  braiding, so every maze is unique and always solvable, with occasional shortcuts.
- **4 difficulties** — Easy 11×11, Medium 17×17, Hard 23×23, Expert 31×31.
  Each level grows the maze slightly within the chosen difficulty.
- **Level progression** — win screen with time / moves / stars / score, then
  straight into the next, bigger level.
- **Collectibles** — 3 gold stars per maze for bonus score.
- **Timer + move counter**, with **best time per difficulty** saved in
  `localStorage`.
- **Fog of war** toggle — only a soft radius around you is visible.
- **Minimap** toggle — live overview with walls, trail, stars, goal and player.
- **Trail** toggle, **hint** button (briefly draws the next stretch of the
  shortest path, BFS).
- **Smooth controls** — arrow keys / WASD with hold-to-glide movement and
  cornering, swipe gestures on touch screens, and an on-screen D-pad on
  coarse-pointer devices. Shortcuts: `N` new maze, `H` hint, `F` fog,
  `Enter` next level.
- **Modern dark UI** — gradient glow walls, animated pulsing portal and player,
  confetti win celebration, glassmorphism panels. Fully responsive and
  HiDPI-aware (devicePixelRatio scaling).

## Tech

One self-contained `index.html` (HTML + CSS + vanilla JS, canvas rendering).
Nothing is loaded from the network; best times and difficulty preference are
stored only in the browser's `localStorage`.

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/chyuan0511/lumen-maze-runner/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/chyuan0511/lumen-maze-runner/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

Built for the [make.fun "Make the best maze game" bounty](https://make.fun/bounty/best-maze-game-20261212-1200).
