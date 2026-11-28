"use client";

import { useRef } from "react";
import useTape from "../hooks/useTape";
import useType from "../hooks/useType";

export default function Type() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const state = useType();
  useTape(canvasRef, state);

  return (
    <div className="flex relative w-full h-[60vh] glow-canvas">
      <canvas
        ref={canvasRef}
        aria-label={state.text}
        className="flex relative w-full h-full"
      />
    </div>
  );
}
