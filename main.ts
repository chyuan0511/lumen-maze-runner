// LUMEN — Maze Runner entrypoint.
// The game itself is a self-contained page in index.html (no build step,
// no dependencies). This file exists so tooling can find the entrypoint
// and so `npm start` / static hosts know what to serve.

export const entrypoint = "index.html";
export const title = "LUMEN — Maze Runner";

export function describe(): string {
  return `${title}: open ${entrypoint} in a browser to play.`;
}

if (typeof document !== "undefined" && !document.querySelector("canvas")) {
  document.title = title;
}
