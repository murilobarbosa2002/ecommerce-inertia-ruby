import useMotionDisabled from "@/hooks/useMotionDisabled";

export default function SceneBackground() {
  const motionDisabled = useMotionDisabled();

  return (
    <div
      aria-hidden="true"
      data-scene-background=""
      data-scene-static={motionDisabled ? "" : undefined}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-canvas"
    >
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
