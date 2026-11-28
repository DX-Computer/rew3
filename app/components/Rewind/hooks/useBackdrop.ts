import { RefObject, useEffect } from "react";
import {
  BACK_BAR,
  BACK_BAR_READ,
  BACK_CODE_BACK,
  BACK_CODE_HOLD,
  BACK_CODE_LIFE,
  BACK_GRAIN,
  BACK_GROUPS,
  BACK_SCAN_BACK,
  BACK_SCAN_LIFE,
  BACK_WEAR,
} from "../../../lib/constants";
import { Bar } from "../types/rewind.types";
import { tapeSignal } from "./signal";
import tear from "./tear";

const hash = (a: number, b: number, c = 0): number => {
  const v = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
  return v - Math.floor(v);
};

const weights = (group: number, count: number, code: number): number[] => {
  const out: number[] = [];
  let sum = 0;
  for (let j = 0; j < count * 2 - 1; j++) {
    const value =
      j % 2 === 0
        ? 0.35 + hash(group * 31 + j, code) * hash(group * 17 + j, code, 2) * 3.2
        : 0.3 + hash(group * 13 + j, code, 3) * 0.9;
    out.push(value);
    sum += value;
  }
  return out.map((value) => value / sum);
};

const encode = (position: number): Bar[] => {
  const base = Math.floor(position);
  const mix = position - base;
  const bars: Bar[] = [];
  BACK_GROUPS.forEach(([from, to, count], group) => {
    const a = weights(group, count, base);
    const b = weights(group, count, base + 1);
    let x = from;
    a.forEach((value, j) => {
      const width = (value + (b[j] - value) * mix) * (to - from);
      if (j % 2 === 0) bars.push({ x, width });
      x += width;
    });
  });
  return bars;
};

const makeGrain = (): HTMLCanvasElement => {
  const grain = document.createElement("canvas");
  grain.width = BACK_GRAIN;
  grain.height = BACK_GRAIN;
  const gctx = grain.getContext("2d");
  if (!gctx) return grain;
  gctx.fillStyle = "#fff";
  for (let i = 0; i < 70; i++) {
    gctx.globalAlpha = 0.05 + hash(i, 21) * 0.1;
    gctx.beginPath();
    gctx.ellipse(
      hash(i, 22) * BACK_GRAIN,
      hash(i, 23) * BACK_GRAIN,
      6 + hash(i, 24) * 26,
      4 + hash(i, 25) * 16,
      hash(i, 26) * Math.PI,
      0,
      Math.PI * 2,
    );
    gctx.fill();
  }
  for (let i = 0; i < 5200; i++) {
    const size = 0.6 + hash(i, 31) * hash(i, 32) * 2.6;
    gctx.globalAlpha = 0.15 + hash(i, 33) * 0.6;
    gctx.fillRect(hash(i, 34) * BACK_GRAIN, hash(i, 35) * BACK_GRAIN, size, size);
  }
  return grain;
};

const useBackdrop = (
  canvasRef: RefObject<HTMLCanvasElement | null>,
  scanRef: RefObject<HTMLCanvasElement | null>,
) => {
  useEffect(() => {
    const canvas = canvasRef.current;
    const over = scanRef.current;
    if (!canvas || !over) return;
    const ctx = canvas.getContext("2d");
    const sctx = over.getContext("2d");
    if (!ctx || !sctx) return;

    const buffer = document.createElement("canvas");
    const grain = makeGrain();
    const wear = ctx.createPattern(grain, "repeat");
    const wearOver = sctx.createPattern(grain, "repeat");
    let raf = 0;
    let code = 0;
    let scan = 0;
    let last = performance.now();

    const render = (now: number) => {
      const ratio = window.devicePixelRatio || 1;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      [canvas, over].forEach((item) => {
        if (item.width !== w * ratio || item.height !== h * ratio) {
          item.width = w * ratio;
          item.height = h * ratio;
        }
      });
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const delta = Math.min(64, now - last);
      last = now;
      code += tapeSignal.rewinding
        ? -delta / BACK_CODE_BACK
        : delta / BACK_CODE_LIFE;
      scan += tapeSignal.rewinding
        ? -delta / BACK_SCAN_BACK
        : delta / BACK_SCAN_LIFE;

      const whole = Math.floor(code);
      const part = Math.max(0, (code - whole - BACK_CODE_HOLD) / (1 - BACK_CODE_HOLD));
      const eased = part * part * (3 - 2 * part);
      const edge = (px: number): number =>
        h * (0.15 + 0.06 * Math.cos((px / w) * Math.PI * 4 + 0.4));
      const shape = (target: CanvasRenderingContext2D, bar: Bar) => {
        const left = bar.x * w;
        const right = left + bar.width * w;
        target.moveTo(left, edge(left));
        target.lineTo(right, edge(right));
        target.lineTo(right, h - edge(right));
        target.lineTo(left, h - edge(left));
        target.closePath();
      };

      const coded = encode(whole + eased);
      ctx.fillStyle = BACK_BAR;
      ctx.beginPath();
      coded.forEach((bar) => shape(ctx, bar));
      ctx.fill();

      if (wear) {
        coded.forEach((bar, index) => {
          ctx.save();
          ctx.beginPath();
          shape(ctx, bar);
          ctx.clip();
          ctx.globalCompositeOperation = "destination-out";
          ctx.globalAlpha = BACK_WEAR * (0.55 + hash(index, 41) * 0.9);
          ctx.translate(
            Math.floor(hash(index, 42) * BACK_GRAIN),
            Math.floor(hash(index, 43) * BACK_GRAIN),
          );
          ctx.fillStyle = wear;
          ctx.fillRect(-BACK_GRAIN, -BACK_GRAIN, w + BACK_GRAIN * 2, h + BACK_GRAIN * 2);
          ctx.restore();
        });
      }

      tear(ctx, canvas, buffer, w, h, ratio, now, tapeSignal.rewinding);

      const step = Math.floor(scan);
      const index = ((step % coded.length) + coded.length) % coded.length;
      sctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      sctx.clearRect(0, 0, w, h);
      sctx.globalCompositeOperation = "source-over";
      sctx.globalAlpha = 1;
      sctx.fillStyle = BACK_BAR_READ;
      sctx.beginPath();
      shape(sctx, coded[index]);
      sctx.fill();
      if (wearOver) {
        sctx.globalCompositeOperation = "destination-out";
        sctx.globalAlpha = BACK_WEAR * (0.55 + hash(index, 41) * 0.9);
        sctx.fillStyle = wearOver;
        sctx.fillRect(0, 0, w, h);
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [canvasRef, scanRef]);
};

export default useBackdrop;
