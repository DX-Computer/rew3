import {
  MARKER_ANGLE,
  MARKER_BODY,
  MARKER_LABEL,
  MARKER_LENGTH,
  MARKER_LINES,
  MARKER_RIB,
  MARKER_SILVER,
  MARKER_SMALL,
  MARKER_TIP,
} from "../../../lib/constants";

const slab = (
  ctx: CanvasRenderingContext2D,
  from: number,
  to: number,
  startHalf: number,
  endHalf: number,
  color: string,
) => {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(from, -startHalf);
  ctx.lineTo(to, -endHalf);
  ctx.lineTo(to, endHalf);
  ctx.lineTo(from, startHalf);
  ctx.closePath();
  ctx.fill();
};

const drawMarker = (
  ctx: CanvasRenderingContext2D,
  tip: number[],
  unit: number,
) => {
  const l = unit * MARKER_LENGTH;
  const half = l * 0.05;

  ctx.save();
  ctx.translate(tip[0], tip[1]);
  ctx.rotate(MARKER_ANGLE);

  ctx.fillStyle = MARKER_TIP;
  ctx.beginPath();
  ctx.moveTo(l * 0.065, -l * 0.022);
  ctx.bezierCurveTo(l * 0.02, -l * 0.022, 0, -l * 0.012, 0, 0);
  ctx.bezierCurveTo(0, l * 0.012, l * 0.02, l * 0.022, l * 0.065, l * 0.022);
  ctx.closePath();
  ctx.fill();

  slab(ctx, l * 0.06, l * 0.115, l * 0.028, l * 0.028, MARKER_BODY);
  slab(ctx, l * 0.115, l * 0.15, l * 0.028, half, MARKER_BODY);
  slab(ctx, l * 0.15, l * 0.19, half, half, MARKER_SILVER);
  slab(ctx, l * 0.19, l * 0.74, half, half, MARKER_BODY);
  slab(ctx, l * 0.74, l * 0.775, half, half, MARKER_SILVER);
  slab(ctx, l * 0.775, l * 0.99, l * 0.057, l * 0.057, MARKER_BODY);

  ctx.fillStyle = MARKER_BODY;
  ctx.beginPath();
  ctx.ellipse(l * 0.99, 0, l * 0.012, l * 0.057, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = MARKER_RIB;
  ctx.lineWidth = Math.max(1, l * 0.004);
  ctx.beginPath();
  for (let i = -2; i <= 2; i++) {
    ctx.moveTo(l * 0.79, i * l * 0.02);
    ctx.lineTo(l * 0.98, i * l * 0.02);
  }
  ctx.stroke();

  ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
  ctx.fillRect(l * 0.06, -half * 0.72, l * 0.92, half * 0.2);

  ctx.fillStyle = MARKER_SILVER;
  ctx.textBaseline = "middle";
  ctx.save();
  ctx.translate(l * 0.215, -l * 0.008);
  ctx.scale(0.82, 1);
  ctx.font = `900 ${l * 0.078}px "Arial Black", "Helvetica Neue", Arial, sans-serif`;
  ctx.letterSpacing = `${-l * 0.004}px`;
  ctx.fillText(MARKER_LABEL, 0, 0);
  ctx.restore();
  ctx.letterSpacing = "0px";
  ctx.font = `700 ${l * 0.0095}px "Helvetica Neue", Arial, sans-serif`;
  ctx.fillText(MARKER_SMALL, l * 0.217, l * 0.034);
  ctx.fillRect(l * 0.53, -half * 0.62, Math.max(1, l * 0.003), half * 1.24);
  MARKER_LINES.forEach((text, index) => {
    const last = index === MARKER_LINES.length - 1;
    ctx.font = `${last ? 900 : 700} ${l * (last ? 0.028 : 0.02)}px "Helvetica Neue", Arial, sans-serif`;
    ctx.fillText(text, l * 0.545, (index - 1) * l * 0.027);
  });

  ctx.restore();
};

export default drawMarker;
