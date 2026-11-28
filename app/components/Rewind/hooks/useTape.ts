import { RefObject, useEffect, useRef } from "react";
import drawMarker from "./marker";
import { tapeSignal } from "./signal";
import tear from "./tear";
import {
  MARKER_EASE,
  TAPE_COLOR,
  TAPE_DEPTH,
  TAPE_FILL,
  TAPE_FLOW,
  TAPE_GHOST_LIFE,
  TAPE_HEIGHT,
  TAPE_LINE,
  TAPE_NIB,
  TAPE_SHADOW,
  TAPE_SLANT,
  TAPE_TRACE,
  TAPE_WRITE_LIFE,
} from "../../../lib/constants";
import { GLYPH_GAP, glyphWidth, script } from "../../../lib/glyphs";
import { Letter, TapeLayout, TypeState } from "../types/rewind.types";

const layout = (w: number, h: number, letters: Letter[]): TapeLayout => {
  const slots: number[] = [];
  let cols = 0;
  letters.forEach((letter) => {
    slots.push(cols);
    cols += glyphWidth(letter.char) + GLYPH_GAP;
  });
  const unit = Math.min(h * TAPE_HEIGHT, (w * TAPE_FILL) / Math.max(1, cols));
  return {
    unit,
    x: (w - cols * unit) / 2,
    y: (h - unit) / 2 - unit * 0.1,
    slots,
  };
};

const wobble = (seed: number): number => {
  const v = Math.sin(seed * 91.7) * 43758.5453;
  return v - Math.floor(v) - 0.5;
};

const write = (
  ctx: CanvasRenderingContext2D,
  char: string,
  x: number,
  y: number,
  unit: number,
  progress: number,
  seed: number,
): number[] | null => {
  let tip: number[] | null = null;
  const { loops, samples } = script(char);
  const lift = wobble(seed) * 0.06;
  const size = 1 + wobble(seed + 3) * 0.07;
  const at = (point: number[], shift = 0): number[] => [
    x +
      (point[0] +
        (1 - point[1]) * TAPE_SLANT +
        Math.sin(point[1] * 5 + seed) * 0.012 +
        shift) *
        unit *
        size,
    y +
      (point[1] * size + lift + Math.sin(point[0] * 4 + seed * 2) * 0.012 + shift) *
        unit,
  ];
  const trace = (points: number[][], shift = 0) => {
    points.forEach((point, index) => {
      const [px, py] = at(point, shift);
      if (index === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
  };

  const drawn = Math.min(1, progress / TAPE_TRACE);
  const body = Math.max(0, (progress - TAPE_TRACE) / (1 - TAPE_TRACE));
  let left = Math.round(samples * drawn);
  if (left < 1 || loops.length === 0) return null;

  if (body > 0) {
    ctx.globalAlpha = body;
    ctx.fillStyle = `rgb(${TAPE_SHADOW})`;
    for (let step = 8; step >= 1; step--) {
      ctx.beginPath();
      loops.forEach((points) => {
        trace(points, (TAPE_DEPTH * step) / 8);
        ctx.closePath();
      });
      ctx.fill("evenodd");
    }
    ctx.fillStyle = `rgb(${TAPE_COLOR})`;
    ctx.beginPath();
    loops.forEach((points) => {
      trace(points);
      ctx.closePath();
    });
    ctx.fill("evenodd");
    ctx.globalAlpha = 1;
  }

  ctx.strokeStyle = `rgb(${TAPE_LINE})`;
  ctx.lineWidth = unit * TAPE_NIB;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  loops.forEach((points) => {
    const shown = Math.min(points.length, left);
    left -= shown;
    if (shown < 1) return;
    tip = at(points[shown - 1]);
    trace(points.slice(0, shown));
  });
  ctx.stroke();

  return drawn < 1 ? tip : null;
};

const useTape = (
  canvasRef: RefObject<HTMLCanvasElement | null>,
  state: TypeState,
) => {
  const idRef = useRef<number>(state.text.length);
  const textRef = useRef<string>(state.text);
  const cursorRef = useRef<number>(state.cursorPos);
  const lettersRef = useRef<Letter[]>(
    state.text
      .split("")
      .map((char, id) => ({ id, char, born: 0, gone: null })),
  );
  const flowRef = useRef<number[] | null>(null);
  const markerRef = useRef<number[] | null>(null);

  useEffect(() => {
    const prev = textRef.current;
    const next = state.text;
    cursorRef.current = state.cursorPos;
    if (prev === next) return;

    const now = performance.now();
    const letters = lettersRef.current;
    const live = letters
      .map((letter, index) => (letter.gone === null ? index : -1))
      .filter((index) => index >= 0);

    let head = 0;
    while (head < next.length && head < prev.length && prev[head] === next[head])
      head++;
    const added = Math.max(0, next.length - prev.length);
    const gone = Math.max(0, prev.length - next.length);

    for (let i = head; i < head + gone; i++) {
      const letter = letters[live[i]];
      if (letter) letter.gone = now;
    }

    if (added > 0) {
      const at = head > 0 ? (live[head - 1] ?? letters.length - 1) + 1 : 0;
      letters.splice(
        at,
        0,
        ...Array.from({ length: added }, (_, n) => ({
          id: idRef.current++,
          char: next[head + n],
          born: now,
          gone: null,
        })),
      );
    }

    textRef.current = next;
  }, [state]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const buffer = document.createElement("canvas");
    let raf = 0;

    const render = (now: number) => {
      const ratio = window.devicePixelRatio || 1;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== w * ratio || canvas.height !== h * ratio) {
        canvas.width = w * ratio;
        canvas.height = h * ratio;
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = `rgb(${TAPE_COLOR})`;
      ctx.strokeStyle = `rgb(${TAPE_COLOR})`;

      lettersRef.current = lettersRef.current.filter(
        (letter) => letter.gone === null || now - letter.gone < TAPE_GHOST_LIFE,
      );
      const letters = lettersRef.current;
      tapeSignal.rewinding = letters.some((letter) => letter.gone !== null);
      const place = layout(w, h, letters);
      const flow = flowRef.current ?? [place.unit, place.x];
      flowRef.current = [
        flow[0] + (place.unit - flow[0]) * TAPE_FLOW,
        flow[1] + (place.x - flow[1]) * TAPE_FLOW,
      ];
      const [unit, x] = flowRef.current;

      let target: number[] = [x, place.y + unit * 0.55];
      let seen = 0;
      letters.forEach((letter, index) => {
        if (letter.gone !== null) return;
        seen++;
        if (seen === cursorRef.current) {
          target = [
            x + (place.slots[index] + glyphWidth(letter.char)) * unit,
            place.y + unit * 0.55,
          ];
        }
      });

      letters.forEach((letter, index) => {
        const progress =
          letter.gone !== null
            ? 1 - (now - letter.gone) / TAPE_GHOST_LIFE
            : Math.min(1, (now - letter.born) / TAPE_WRITE_LIFE);
        target =
          write(
            ctx,
            letter.char,
            x + place.slots[index] * unit,
            place.y,
            unit,
            progress,
            letter.id,
          ) ?? target;
      });

      const held = markerRef.current ?? target;
      markerRef.current = [
        held[0] + (target[0] - held[0]) * MARKER_EASE,
        held[1] + (target[1] - held[1]) * MARKER_EASE,
      ];
      tear(ctx, canvas, buffer, w, h, ratio, now, tapeSignal.rewinding);
      drawMarker(ctx, markerRef.current, unit);

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [canvasRef]);
};

export default useTape;
