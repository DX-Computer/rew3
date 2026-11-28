import { RefObject, useEffect } from "react";
import {
  BACK_BANDS,
  BACK_CELL,
  BACK_CHARS,
  BACK_COLUMNS,
  BACK_COLUMN_FROM,
  BACK_COLUMN_STEP,
  BACK_COLUMN_TO,
  BACK_DIGITS,
  BACK_INK,
  BACK_LABEL,
  BACK_LABELS,
  BACK_TICK,
  BACK_TILT,
  BACK_TOKENS,
} from "../../../lib/constants";
import { tapeSignal } from "./signal";

const hash = (a: number, b: number, c = 0): number => {
  const v = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
  return v - Math.floor(v);
};

const patch = (px: number, py: number): number =>
  Math.max(
    0,
    0.5 + 0.5 * Math.sin(px * 0.004 + 1.3) * Math.cos(py * 0.006 + px * 0.0015),
  );

const useAscii = (canvasRef: RefObject<HTMLCanvasElement | null>, seed: number) => {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rolls = new Map<number, number>();
    const base = seed * 7919;
    const family = getComputedStyle(canvas).fontFamily;

    const rolled = (key: number, tick: number, chance: number): number => {
      if (hash(key, tick, 7) < chance) rolls.set(key, (rolls.get(key) ?? 0) + 1);
      return rolls.get(key) ?? 0;
    };

    const stamp = (
      chars: string,
      px: number,
      py: number,
      cell: number,
      strength: number,
      key: number,
    ) => {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate((hash(key, 3) - 0.5) * 0.024);
      for (let i = 0; i < chars.length; i++) {
        const worn = 0.25 + 0.75 * patch(px + i * cell + base, py + base);
        const alpha = strength * worn * (0.7 + 0.3 * hash(key, i, 5));
        if (alpha < 0.07 || chars[i] === " ") continue;
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.fillText(chars[i], i * cell, (hash(key, i, 9) - 0.5) * cell * 0.08);
      }
      ctx.restore();
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        if (canvas.width !== 0) canvas.width = 0;
        return;
      }
      const ratio = window.devicePixelRatio || 1;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== w * ratio || canvas.height !== h * ratio) {
        canvas.width = w * ratio;
        canvas.height = h * ratio;
      }
      const tick = Math.floor(performance.now() / BACK_TICK);
      const cell = Math.max(11, w * BACK_CELL);
      const cols = Math.ceil(w / cell);
      const chance = tapeSignal.rewinding ? 0.35 : 0.02;

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.translate(w / 2, h / 2);
      ctx.rotate(BACK_TILT * (seed % 2 === 0 ? 1 : -1));
      ctx.translate(-w / 2, -h / 2);
      ctx.textBaseline = "top";
      ctx.font = `${cell * 0.9}px ${family}`;
      ctx.fillStyle = BACK_INK;

      BACK_BANDS.forEach((fy, band) => {
        const row = band + base;
        let col = Math.floor(hash(row, 2) * 4);
        for (let seg = 0; col < cols; seg++) {
          const key = row * 100 + seg;
          const kind = hash(row, seg, 1);
          const roll = rolled(key, tick, chance);
          let chars = "";
          let strength = 0.5;
          if (kind < 0.2) {
            col += 2 + Math.floor(hash(row, seg, 4) * 5);
            continue;
          } else if (kind < 0.46) {
            for (let i = 0; i < 7; i++)
              chars += hash(key, i, roll) < 0.5 ? "0" : "1";
            if (hash(row, seg, 6) < 0.35) chars += "}";
          } else if (kind < 0.58) {
            chars = BACK_TOKENS[Math.floor(hash(row, seg, 8) * BACK_TOKENS.length)];
          } else {
            strength = 0.3;
            const length = 5 + Math.floor(hash(row, seg, 4) * 11);
            for (let i = 0; i < length; i++)
              chars += BACK_CHARS[Math.floor(hash(key, i, roll + 2) * BACK_CHARS.length)];
          }
          stamp(chars, col * cell, fy * h, cell, strength, key);
          col += chars.length + 1 + Math.floor(hash(row, seg, 5) * 3);
        }
      });

      BACK_COLUMNS.forEach((group, g) => {
        let row = 0;
        for (let fy = BACK_COLUMN_FROM; fy < BACK_COLUMN_TO; fy += BACK_COLUMN_STEP) {
          row++;
          group.forEach((fx, n) => {
            const key = base + 5000 + g * 400 + row * 4 + n;
            if (hash(key, 1) < 0.22) return;
            const roll = rolled(key, tick, chance);
            const char = BACK_DIGITS[Math.floor(hash(key, roll, 3) * BACK_DIGITS.length)];
            stamp(char, fx * w, fy * h, cell, 0.42, key);
          });
        }
      });

      ctx.fillStyle = BACK_LABEL;
      ctx.font = `700 ${cell * 1.05}px ${family}`;
      BACK_LABELS.forEach(([fx, fy, label], index) => {
        const shift = seed === 0 ? 0 : (hash(base, index, 12) - 0.5) * 0.12;
        stamp(label, (fx + shift) * w, fy * h, cell * 0.66, 1.25, base + 9000 + index);
      });
      ctx.globalAlpha = 1;
    };

    draw();
    const timer = setInterval(draw, BACK_TICK);
    return () => clearInterval(timer);
  }, [canvasRef, seed]);
};

export default useAscii;
