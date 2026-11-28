"use client";

import { useRef } from "react";
import useBackdrop from "../hooks/useBackdrop";

export default function Backdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scanRef = useRef<HTMLCanvasElement | null>(null);
  useBackdrop(canvasRef, scanRef);

  return (
    <div className="flex absolute inset-0 w-full h-full overflow-hidden">
      <div className="flex absolute inset-0 w-full h-full mix-blend-screen">
        <canvas
          ref={canvasRef}
          aria-hidden
          className="flex relative w-full h-full"
        />
      </div>
      <div className="flex absolute inset-0 w-full h-full">
        <canvas
          ref={scanRef}
          aria-hidden
          className="flex relative w-full h-full"
        />
      </div>
    </div>
  );
}
