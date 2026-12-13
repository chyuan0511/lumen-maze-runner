# 🌀 LUMEN II — Neon Maze Runner

**Escape the Lumen.** A neon maze game where every run is a small adventure:
hunt the **gold key**, unlock the **door** guarding the exit, dodge patrolling
**sentries**, ride **portals**, grab **power-ups** and chase all **five stars** —
across four game modes, four themes, a 12-level campaign and shareable seeds.

One self-contained `index.html`. No dependencies, no build step, no network.
Open it and play.

## ▶️ How to run

Open `index.html` in any modern browser (double-click it, or serve the folder):

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
# or: npx serve .
```

## 🎮 Game modes

| Mode | Twist |
|---|---|
| 🧭 **Classic** | Key, door, sentries, portals — reach the exit, maximise score |
| ⏱️ **Timed race** | Beat the countdown or the Lumen keeps you |
| 🌫️ **Fog challenge** | Only a small radius around you is visible |
| ⭐ **Star hunt** | The exit stays locked until all 5 stars are collected |

Plus **4 difficulties** (11×11 → 31×31), a **12-level campaign** that grows the
maze as you progress (levels unlock and persist), and a **daily seed** —
everyone who plays today gets the same maze.

## 🗝️ What's inside the maze

- 🔑 **Gold key & locked door** — the door sits on the solution path; the key is
  always placed somewhere reachable *without* crossing it (verified by BFS)
- 👁️ **Sentries** — patrol enemies that pathfind between distant cells; getting
  caught sends you back to the start with a +5s penalty and screen shake
- 🌀 **Portals** — a linked pair of spinning teleporters
- ⚡🍀❄️ **Power-ups** — speed boost, full-maze reveal, sentry freeze (timed, HUD-tracked)
- ⭐ **5 collectible stars** per maze, score + time bonus, best-time tracking
- 🌱 **Seeded generation** — type any seed (`dragon-42`) to replay or share an
  exact maze; generation is fully deterministic

## ✨ Presentation

- Animated **aurora background** with drifting colour fields and twinkling stars
- **Neon double-stroke walls** with gradient + glow, checker floors, visited-cell trail
- Glowing orb player with particle trail, burst effects on every pickup,
  confetti cannons and a trophy screen on victory
- **4 themes** — Nebula, Ember, Verdant, and high-contrast Mono — recolouring the
  whole UI, maze, minimap and background live
- **WebAudio sound effects** synthesised in code (no audio files), mutable with `M`
- Live **minimap** (walls, trail, stars, key, door, portals, sentries, goal)
- **10 achievements** with toast notifications, persistent stats
- Tutorial start screen, win/lose screens, toasts for every event

## 🕹️ Controls

- **Arrow keys / WASD** — hold to glide, with cornering (queue your next turn)
- **Swipe** or on-screen **D-pad** on touch devices
- `H` hint (BFS shortest route to key/star/exit, −25 pts) · `F` fog ·
  `N` new maze · `M` mute · `Enter` start / next level

## 🛠️ Tech notes

- **Procedural generation**: recursive backtracker + loop braiding, seeded with
  FNV-1a hashing and a mulberry32 PRNG — every maze is unique per seed and
  always solvable
- **BFS everywhere**: solution path (door placement), key-reachability proof,
  entity placement by distance, sentry patrol routes, hint pathfinding
- Canvas rendering with `requestAnimationFrame`, smooth eased cell-to-cell
  movement, particle system, radial-gradient fog of war
- Progress (campaign unlocks, achievements, best times, preferences) persists
  in `localStorage`; nothing leaves the browser

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/chyuan0511/lumen-maze-runner/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/chyuan0511/lumen-maze-runner/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

Built for the [make.fun "Make the best maze game" bounty](https://make.fun/bounty/best-maze-game-20261212-1200).
