export type Point = [x: number, y: number];

/** Return a seeded random source, so that every build draws the same picture. */
export function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
}

/** Return the numbers from start to end, both included. */
export function range(start: number, end: number, step = 1) {
  return Array.from(
    { length: Math.floor((end - start) / step) + 1 },
    (_, i) => start + i * step,
  );
}

/** Return an SVG path through the points, rounded to keep the page small. */
export function toPath(points: Point[]) {
  return "M" + points.map((point) => point.map((n) => +n.toFixed(1)).join(" ")).join("L");
}
