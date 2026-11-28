import {
  TEAR_BANDS,
  TEAR_CHANCE,
  TEAR_CHANCE_BACK,
  TEAR_SLIP,
  TEAR_SLIP_BACK,
  TEAR_TALL,
  TEAR_TICK,
} from "../../../lib/constants";

const hash = (a: number, b: number, c: number): number => {
  const v = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
  return v - Math.floor(v);
};

const tear = (
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  buffer: HTMLCanvasElement,
  w: number,
  h: number,
  ratio: number,
  now: number,
  back: boolean,
) => {
  if (canvas.width === 0 || canvas.height === 0) return;
  const tick = Math.floor(now / TEAR_TICK);
  const chance = back ? TEAR_CHANCE_BACK : TEAR_CHANCE;
  let copied = false;
  for (let i = 0; i < TEAR_BANDS; i++) {
    if (hash(tick, i, 51) > chance) continue;
    if (!copied) {
      if (buffer.width !== canvas.width || buffer.height !== canvas.height) {
        buffer.width = canvas.width;
        buffer.height = canvas.height;
      }
      const bctx = buffer.getContext("2d");
      if (!bctx) return;
      bctx.setTransform(1, 0, 0, 1, 0, 0);
      bctx.clearRect(0, 0, buffer.width, buffer.height);
      bctx.drawImage(canvas, 0, 0);
      copied = true;
    }
    const y = Math.floor(hash(tick, i, 52) * h);
    const tall = Math.max(2, Math.floor(h * (0.004 + hash(tick, i, 53) * TEAR_TALL)));
    const slip =
      (hash(tick, i, 54) - 0.5) * w * (back ? TEAR_SLIP_BACK : TEAR_SLIP);
    ctx.clearRect(0, y, w, tall);
    ctx.drawImage(
      buffer,
      0,
      y * ratio,
      buffer.width,
      tall * ratio,
      slip,
      y,
      w,
      tall,
    );
  }
};

export default tear;
