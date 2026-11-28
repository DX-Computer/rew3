import { RefObject, useEffect } from "react";
import {
  CHIP_BODIES,
  CHIP_LIGHTS,
  CHIP_PINS,
  SKY_FALL,
  SKY_FRAME,
  SKY_LETTERS,
  SKY_LETTER_SHARE,
  SKY_LINES,
  SKY_PALE,
  SKY_RAIN,
  SKY_STARS,
  SKY_TRAIL,
  SKY_VOID,
} from "../../../lib/constants";
import { tapeSignal } from "./signal";

const rnd = (seed: number): number => {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const smooth = (value: number): number => {
  const c = Math.max(0, Math.min(1, value));
  return c * c * (3 - 2 * c);
};

const star = (
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  arm: number,
  kind: number,
  glint: number,
  seed: number,
  tick: number,
  torn: boolean,
) => {
  if (arm >= 1 && rnd(seed * 7.9) < SKY_LETTER_SHARE) {
    const rows = SKY_LETTERS[Math.floor(rnd(seed * 11.3) * SKY_LETTERS.length)];
    const slip = torn ? Math.round((rnd(seed * 2.1 + tick) - 0.5) * 6) : 0;
    if (torn) {
      ctx.fillStyle = `rgba(255, 45, 140, ${Math.min(1, 0.3 + glint)})`;
      ctx.fillRect(sx - 4 + slip, sy - 1, 9, 1);
      ctx.fillStyle = `rgba(34, 224, 240, ${Math.min(1, 0.3 + glint)})`;
      ctx.fillRect(sx - 3 - slip, sy + 1, 7, 1);
    }
    ctx.fillStyle = `rgba(236, 242, 255, ${Math.min(1, 0.2 + glint)})`;
    rows.forEach((row, ry) => {
      for (let rx = 0; rx < row.length; rx++) {
        if (row[rx] === "1") ctx.fillRect(sx - 2 + rx + slip, sy - 2 + ry, 1, 1);
      }
    });
    return;
  }
  ctx.fillStyle = `rgba(70, 110, 255, ${(arm === 0 ? 0.17 : 0.3) * glint})`;
  ctx.fillRect(sx - arm - 1, sy - 1, arm * 2 + 3, 3);
  ctx.fillRect(sx - 1, sy - arm - 1, 3, arm * 2 + 3);
  ctx.fillStyle = `rgba(214, 228, 255, ${0.85 * glint})`;
  if (arm === 0) {
    ctx.fillRect(sx, sy, 1, 1);
    return;
  }
  if (kind === 0 && arm > 1) {
    for (let d = 0; d <= arm - 1; d++) {
      ctx.fillRect(sx - (arm - 1) + d, sy - d, 1, 1);
      ctx.fillRect(sx + (arm - 1) - d, sy - d, 1, 1);
      ctx.fillRect(sx - (arm - 1) + d, sy + d, 1, 1);
      ctx.fillRect(sx + (arm - 1) - d, sy + d, 1, 1);
    }
    ctx.fillRect(sx, sy, 1, 1);
    return;
  }
  ctx.fillRect(sx - arm, sy, arm * 2 + 1, 1);
  ctx.fillRect(sx, sy - arm, 1, arm * 2 + 1);
  if (kind === 2 && arm > 2) {
    ctx.fillRect(sx - 2, sy - 2, 1, 1);
    ctx.fillRect(sx + 2, sy - 2, 1, 1);
    ctx.fillRect(sx - 2, sy + 2, 1, 1);
    ctx.fillRect(sx + 2, sy + 2, 1, 1);
    ctx.fillRect(sx - 1, sy - 1, 3, 3);
  }
};

const drawChip = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  seed: number,
  scale: number,
  t: number,
  alpha: number,
) => {
  const wide = Math.max(4, Math.round((8 + rnd(seed * 3.1) * 7) * scale));
  const high = Math.max(2, Math.round((3 + rnd(seed * 5.3) * 3) * scale));
  const left = Math.round(x - wide / 2);
  const top = Math.round(y - high);
  const pins = 3 + Math.floor(rnd(seed * 7.7) * 4);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = alpha;
  ctx.fillStyle = CHIP_PINS[Math.floor(rnd(seed * 2.9) * CHIP_PINS.length)];
  for (let pin = 0; pin < pins; pin++) {
    const px = left + 1 + Math.round((pin * (wide - 3)) / Math.max(1, pins - 1));
    ctx.fillRect(px, top - 1, 1, 1);
    ctx.fillRect(px, top + high, 1, 1);
  }
  ctx.fillStyle = CHIP_BODIES[Math.floor(rnd(seed * 4.3) * CHIP_BODIES.length)];
  ctx.fillRect(left, top, wide, high);
  ctx.globalAlpha = alpha * 0.55;
  ctx.fillStyle = SKY_PALE;
  ctx.fillRect(left, top, wide, 1);
  if (rnd(seed * 6.1) > 0.4 && wide > 6) {
    ctx.fillRect(left + 2, top + Math.floor(high / 2), Math.floor(wide * 0.45), 1);
  }
  ctx.globalAlpha =
    alpha * (0.5 + 0.5 * Math.abs(Math.sin(t * (2 + rnd(seed) * 4) + seed)));
  ctx.fillStyle = CHIP_LIGHTS[Math.floor(rnd(seed * 9.1) * CHIP_LIGHTS.length)];
  ctx.fillRect(left + wide - 2, top + 1, 1, 1);
  if (rnd(seed * 8.3) > 0.5) ctx.fillRect(left + 1, top + high - 1, 1, 1);
  ctx.globalAlpha = 1;
};

const drawSky = (
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  tick: number,
) => {
  const back = tapeSignal.rewinding;
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = SKY_VOID;
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = 1;

  const ground = Math.floor(h * 0.985);
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < SKY_STARS; i++) {
    const pick = rnd(i * 8.7);
    star(
      ctx,
      Math.floor(rnd(i * 3.7 + 1) * w),
      Math.floor(rnd(i * 5.9 + 2) * ground),
      pick > 0.93 ? 3 : pick > 0.6 ? 1 : 0,
      Math.floor(rnd(i * 2.3) * 3),
      0.25 + 0.75 * Math.abs(Math.sin(t * (0.4 + rnd(i) * 1.4) + i)),
      i,
      tick,
      back && rnd(i + tick * 0.61) > 0.5,
    );
  }
  ctx.globalCompositeOperation = "source-over";

  for (let i = 0; i < SKY_RAIN; i++) {
    const span = 6 + rnd(i * 4.7 + 9) * 10;
    const clock = t + rnd(i * 2.1 + 5) * span;
    const turn = Math.floor(clock / span);
    const part = (clock - turn * span) / span;
    const seed = i * 13.7 + turn * 3.3;
    const depth = 0.45 + rnd(i * 6.9 + 2) * 0.75;
    const fall = Math.min(1, part / SKY_FALL);
    const rest = part > SKY_FALL ? (part - SKY_FALL) / (1 - SKY_FALL) : 0;
    const x =
      rnd(seed * 1.9 + 4) * w +
      Math.sin(clock * (0.6 + rnd(i) * 0.8) + i) * 5 * depth * (1 - fall);
    const y = -12 + fall * fall * (ground + 12);
    const alpha = (0.35 + 0.6 * depth) * (1 - smooth(rest * 1.6));
    if (alpha <= 0.02) continue;
    if (fall < 1) {
      ctx.globalAlpha = 0.22 * depth;
      ctx.fillStyle = i % 4 ? SKY_PALE : SKY_TRAIL;
      ctx.fillRect(
        Math.round(x),
        Math.round(y - 6 - 16 * fall * depth),
        1,
        Math.round(4 + 14 * fall * depth),
      );
      ctx.globalAlpha = 1;
    }
    drawChip(ctx, x, y, seed, depth, t, alpha);
    if (fall >= 1 && rest < 0.25) {
      ctx.globalCompositeOperation = "lighter";
      star(
        ctx,
        Math.round(x),
        ground - 3,
        depth > 0.8 ? 3 : 1,
        i % 3,
        (1 - rest / 0.25) * depth,
        i + 0.5,
        tick,
        false,
      );
      ctx.globalCompositeOperation = "source-over";
    }
  }

  if (back) {
    for (let i = 0; i < 6; i++) {
      ctx.globalAlpha = 0.4 * rnd(i + tick * 0.9);
      ctx.fillStyle = i % 2 ? SKY_TRAIL : SKY_PALE;
      ctx.fillRect(0, Math.floor(rnd(i * 2.9 + tick * 0.7) * h), w, 1);
    }
    ctx.globalAlpha = 1;
  }
};

const useSky = (ref: RefObject<HTMLCanvasElement | null>) => {
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const size = () => {
      const unit = Math.max(1, canvas.clientHeight / SKY_LINES);
      canvas.width = Math.max(160, Math.round(canvas.clientWidth / unit));
      canvas.height = Math.max(160, Math.round(canvas.clientHeight / unit));
      ctx.fillStyle = SKY_VOID;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };
    size();
    window.addEventListener("resize", size);
    let frame = 0;
    let last = 0;
    let time = 14;
    let tick = 0;
    const loop = (now: number) => {
      if (now - last >= SKY_FRAME) {
        time += Math.min(0.1, (now - last) / 1000);
        last = now;
        tick++;
        drawSky(ctx, canvas.width, canvas.height, time, tick);
      }
      frame = window.requestAnimationFrame(loop);
    };
    frame = window.requestAnimationFrame(loop);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", size);
    };
  }, [ref]);
};

export default useSky;
