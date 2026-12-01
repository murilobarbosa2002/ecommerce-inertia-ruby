import { useRef } from "react";

import useMotionDisabled from "@/hooks/useMotionDisabled";

import usePrismScene from "./usePrismScene";

export default function SceneBackground() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motionDisabled = useMotionDisabled();
  usePrismScene(hostRef, canvasRef, motionDisabled);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      data-scene-background=""
      data-scene-static={motionDisabled ? "" : undefined}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-canvas"
    >
      <canvas ref={canvasRef} className="scene-canvas" />
      <i className="scene-blob scene-blob-1" />
      <i className="scene-blob scene-blob-2" />
      <i className="scene-blob scene-blob-3" />
      <div className="scene-rays" />
      <div className="scene-horizon" />
      <div className="scene-grain" />
      <div className="scene-vignette" />
    </div>
  );
}
