"use client";

import { useRef } from "react";
import useSky from "../hooks/useSky";

export default function Sky() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useSky(ref);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="flex fixed inset-0 w-full h-full saturate-150 contrast-125"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
