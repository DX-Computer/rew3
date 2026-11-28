import {
  BlockShapes,
  RawGlyph,
  Script,
} from "../components/Rewind/types/rewind.types";

export const GLYPH_DEPTH = 0.11;
export const GLYPH_DEPTH_STEPS = 6;
export const GLYPH_GAP = -0.02;
export const GLYPH_SPACE = 0.4;
export const GLYPH_STEP = 0.04;

const RAW: Record<string, RawGlyph> = {
  R: {
    width: 0.82,
    outer: [0, 0, 0.7, 0, 0.8, 0.12, 0.8, 0.5, 0.68, 0.58, 0.82, 1, 0.5, 1, 0.4, 0.66, 0.3, 0.66, 0.3, 1, 0, 1],
    holes: [[0.3, 0.24, 0.5, 0.24, 0.5, 0.42, 0.3, 0.42]],
  },
  E: {
    width: 0.7,
    outer: [0, 0, 0.7, 0, 0.7, 0.26, 0.3, 0.26, 0.3, 0.38, 0.6, 0.38, 0.6, 0.62, 0.3, 0.62, 0.3, 0.74, 0.7, 0.74, 0.7, 1, 0, 1],
    holes: [],
  },
  V: {
    width: 0.85,
    outer: [0, 0, 0.3, 0, 0.43, 0.6, 0.56, 0, 0.85, 0, 0.58, 1, 0.27, 1],
    holes: [],
  },
  S: {
    width: 0.75,
    outer: [0.08, 0, 0.75, 0, 0.75, 0.26, 0.3, 0.26, 0.3, 0.37, 0.67, 0.37, 0.75, 0.47, 0.75, 0.9, 0.67, 1, 0, 1, 0, 0.74, 0.45, 0.74, 0.45, 0.63, 0.08, 0.63, 0, 0.53, 0, 0.1],
    holes: [],
  },
  N: {
    width: 0.85,
    outer: [0, 0, 0.28, 0, 0.57, 0.52, 0.57, 0, 0.85, 0, 0.85, 1, 0.57, 1, 0.28, 0.48, 0.28, 1, 0, 1],
    holes: [],
  },
  G: {
    width: 0.8,
    outer: [0.1, 0, 0.8, 0, 0.8, 0.28, 0.3, 0.28, 0.3, 0.72, 0.52, 0.72, 0.52, 0.6, 0.42, 0.6, 0.42, 0.42, 0.8, 0.42, 0.8, 0.9, 0.7, 1, 0.1, 1, 0, 0.9, 0, 0.1],
    holes: [],
  },
  I: { width: 0.32, outer: [0, 0, 0.32, 0, 0.32, 1, 0, 1], holes: [] },
  W: {
    width: 1.15,
    outer: [0, 0, 0.28, 0, 0.36, 0.55, 0.47, 0.15, 0.68, 0.15, 0.79, 0.55, 0.87, 0, 1.15, 0, 0.95, 1, 0.68, 1, 0.575, 0.6, 0.47, 1, 0.2, 1],
    holes: [],
  },
  B: {
    width: 0.8,
    outer: [0, 0, 0.68, 0, 0.8, 0.1, 0.8, 0.42, 0.72, 0.5, 0.8, 0.58, 0.8, 0.9, 0.68, 1, 0, 1],
    holes: [
      [0.3, 0.22, 0.52, 0.22, 0.52, 0.38, 0.3, 0.38],
      [0.3, 0.62, 0.52, 0.62, 0.52, 0.78, 0.3, 0.78],
    ],
  },
  D: {
    width: 0.8,
    outer: [0, 0, 0.62, 0, 0.8, 0.18, 0.8, 0.82, 0.62, 1, 0, 1],
    holes: [[0.3, 0.26, 0.5, 0.26, 0.5, 0.74, 0.3, 0.74]],
  },
  U: {
    width: 0.8,
    outer: [0, 0, 0.3, 0, 0.3, 0.72, 0.5, 0.72, 0.5, 0, 0.8, 0, 0.8, 0.9, 0.7, 1, 0.1, 1, 0, 0.9],
    holes: [],
  },
  L: {
    width: 0.65,
    outer: [0, 0, 0.3, 0, 0.3, 0.72, 0.65, 0.72, 0.65, 1, 0, 1],
    holes: [],
  },
  "3": {
    width: 0.75,
    outer: [0, 0, 0.67, 0, 0.75, 0.1, 0.75, 0.42, 0.68, 0.5, 0.75, 0.58, 0.75, 0.9, 0.67, 1, 0, 1, 0, 0.74, 0.45, 0.74, 0.45, 0.62, 0.15, 0.62, 0.15, 0.38, 0.45, 0.38, 0.45, 0.26, 0, 0.26],
    holes: [],
  },
  "<": {
    width: 0.7,
    outer: [0.7, 0, 0.7, 0.3, 0.36, 0.5, 0.7, 0.7, 0.7, 1, 0, 0.62, 0, 0.38],
    holes: [],
  },
  P: {
    width: 0.8,
    outer: [0, 0, 0.68, 0, 0.8, 0.12, 0.8, 0.5, 0.68, 0.62, 0.3, 0.62, 0.3, 1, 0, 1],
    holes: [[0.3, 0.24, 0.5, 0.24, 0.5, 0.4, 0.3, 0.4]],
  },
  O: {
    width: 0.8,
    outer: [0.12, 0, 0.68, 0, 0.8, 0.12, 0.8, 0.88, 0.68, 1, 0.12, 1, 0, 0.88, 0, 0.12],
    holes: [[0.3, 0.26, 0.5, 0.26, 0.5, 0.74, 0.3, 0.74]],
  },
  T: {
    width: 0.75,
    outer: [0, 0, 0.75, 0, 0.75, 0.27, 0.52, 0.27, 0.52, 1, 0.23, 1, 0.23, 0.27, 0, 0.27],
    holes: [],
  },
  A: {
    width: 0.85,
    outer: [0.25, 0, 0.6, 0, 0.85, 1, 0.56, 1, 0.52, 0.8, 0.33, 0.8, 0.29, 1, 0, 1],
    holes: [[0.38, 0.42, 0.47, 0.42, 0.5, 0.58, 0.35, 0.58]],
  },
  C: {
    width: 0.75,
    outer: [0.1, 0, 0.75, 0, 0.75, 0.28, 0.3, 0.28, 0.3, 0.72, 0.75, 0.72, 0.75, 1, 0.1, 1, 0, 0.9, 0, 0.1],
    holes: [],
  },
  K: {
    width: 0.85,
    outer: [0, 0, 0.3, 0, 0.3, 0.36, 0.52, 0, 0.85, 0, 0.56, 0.48, 0.85, 1, 0.53, 1, 0.38, 0.7, 0.3, 0.8, 0.3, 1, 0, 1],
    holes: [],
  },
  "0": {
    width: 0.75,
    outer: [0.1, 0, 0.65, 0, 0.75, 0.1, 0.75, 0.9, 0.65, 1, 0.1, 1, 0, 0.9, 0, 0.1],
    holes: [[0.28, 0.26, 0.47, 0.26, 0.47, 0.74, 0.28, 0.74]],
  },
  "1": {
    width: 0.5,
    outer: [0.12, 0, 0.4, 0, 0.4, 1, 0.12, 1, 0.12, 0.3, 0, 0.3, 0, 0.1],
    holes: [],
  },
  "2": {
    width: 0.75,
    outer: [0, 0, 0.67, 0, 0.75, 0.1, 0.75, 0.52, 0.67, 0.62, 0.3, 0.62, 0.3, 0.74, 0.75, 0.74, 0.75, 1, 0, 1, 0, 0.48, 0.08, 0.38, 0.45, 0.38, 0.45, 0.26, 0, 0.26],
    holes: [],
  },
  "4": {
    width: 0.78,
    outer: [0, 0, 0.28, 0, 0.28, 0.4, 0.47, 0.4, 0.47, 0, 0.75, 0, 0.75, 1, 0.47, 1, 0.47, 0.66, 0, 0.66],
    holes: [],
  },
  "5": {
    width: 0.75,
    outer: [0, 0, 0.75, 0, 0.75, 0.26, 0.3, 0.26, 0.3, 0.38, 0.67, 0.38, 0.75, 0.48, 0.75, 0.9, 0.67, 1, 0, 1, 0, 0.74, 0.45, 0.74, 0.45, 0.62, 0, 0.62],
    holes: [],
  },
  "6": {
    width: 0.75,
    outer: [0.1, 0, 0.75, 0, 0.75, 0.26, 0.3, 0.26, 0.3, 0.38, 0.67, 0.38, 0.75, 0.48, 0.75, 0.9, 0.65, 1, 0.1, 1, 0, 0.9, 0, 0.1],
    holes: [[0.3, 0.6, 0.47, 0.6, 0.47, 0.76, 0.3, 0.76]],
  },
  "7": {
    width: 0.72,
    outer: [0, 0, 0.72, 0, 0.72, 0.22, 0.42, 1, 0.12, 1, 0.38, 0.27, 0, 0.27],
    holes: [],
  },
  "8": {
    width: 0.75,
    outer: [0.1, 0, 0.65, 0, 0.75, 0.1, 0.75, 0.42, 0.68, 0.5, 0.75, 0.58, 0.75, 0.9, 0.65, 1, 0.1, 1, 0, 0.9, 0, 0.58, 0.07, 0.5, 0, 0.42, 0, 0.1],
    holes: [
      [0.28, 0.2, 0.47, 0.2, 0.47, 0.38, 0.28, 0.38],
      [0.28, 0.62, 0.47, 0.62, 0.47, 0.8, 0.28, 0.8],
    ],
  },
  "9": {
    width: 0.75,
    outer: [0.1, 0, 0.65, 0, 0.75, 0.1, 0.75, 0.9, 0.65, 1, 0, 1, 0, 0.74, 0.45, 0.74, 0.45, 0.62, 0.08, 0.62, 0, 0.52, 0, 0.1],
    holes: [[0.28, 0.24, 0.45, 0.24, 0.45, 0.4, 0.28, 0.4]],
  },
};

const corners = (flat: number[], dx: number, shift: number): string => {
  const out: string[] = [];
  for (let i = 0; i < flat.length; i += 2)
    out.push(`${(flat[i] + dx + shift).toFixed(3)},${(flat[i + 1] + shift).toFixed(3)}`);
  return out.join(" ");
};

export const blockShapes = (text: string): BlockShapes => {
  const shapes: BlockShapes = { width: 0, outers: [], holes: [], depths: [] };
  text.split("").forEach((char) => {
    const raw = RAW[char];
    if (!raw) {
      shapes.width += GLYPH_SPACE;
      return;
    }
    for (let step = GLYPH_DEPTH_STEPS; step >= 1; step--)
      shapes.depths.push(
        [raw.outer, ...raw.holes]
          .map(
            (flat) =>
              `M${corners(flat, shapes.width, (GLYPH_DEPTH * step) / GLYPH_DEPTH_STEPS)}Z`,
          )
          .join(" "),
      );
    shapes.outers.push(corners(raw.outer, shapes.width, 0));
    raw.holes.forEach((hole) => shapes.holes.push(corners(hole, shapes.width, 0)));
    shapes.width += raw.width + GLYPH_GAP;
  });
  return shapes;
};

const loop = (flat: number[]): number[][] => {
  const points: number[][] = [];
  for (let i = 0; i < flat.length; i += 2) points.push([flat[i], flat[i + 1]]);
  points.push(points[0]);
  const out: number[][] = [points[0]];
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1];
    const [bx, by] = points[i];
    const steps = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / GLYPH_STEP));
    for (let s = 1; s <= steps; s++) {
      out.push([ax + ((bx - ax) * s) / steps, ay + ((by - ay) * s) / steps]);
    }
  }
  return out;
};

const cache = new Map<string, Script>();

export const script = (char: string): Script => {
  const cached = cache.get(char);
  if (cached) return cached;

  const raw = RAW[char];
  const loops = raw ? [loop(raw.outer), ...raw.holes.map(loop)] : [];
  const made: Script = {
    width: raw ? raw.width : GLYPH_SPACE,
    loops,
    samples: loops.reduce((sum, points) => sum + points.length, 0),
  };
  cache.set(char, made);
  return made;
};

export const glyphWidth = (char: string): number => script(char).width;
