import { type PointerEvent, type ReactNode, useRef } from "react";

import useMotionDisabled from "@/hooks/useMotionDisabled";
import { isHoverPointer, pointerRatio } from "@/lib/motion/pointer";

export interface TiltSurfaceProps {
  children: ReactNode;
  className?: string;
  maxAngle?: number;
}

const FOLLOW_TRANSITION = "transform 100ms ease-out";
const RETURN_TRANSITION = "transform 600ms cubic-bezier(0.2, 1.3, 0.3, 1)";

export default function TiltSurface({
  children,
  className,
  maxAngle = 9,
}: TiltSurfaceProps) {
  const disabled = useMotionDisabled();
  const ref = useRef<HTMLDivElement>(null);

  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    const element = ref.current;
    if (!element || !isHoverPointer(event.pointerType)) return;

    const { x, y } = pointerRatio(
      event.clientX,
      event.clientY,
      element.getBoundingClientRect(),
    );
    element.style.transition = FOLLOW_TRANSITION;
    element.style.transform = `perspective(900px) rotateY(${String(x * maxAngle)}deg) rotateX(${String(-y * maxAngle)}deg) translateZ(6px)`;
  };

  const reset = () => {
    const element = ref.current;
    if (!element) return;

    element.style.transition = RETURN_TRANSITION;
    element.style.transform = "";
  };

  return (
    <div
      ref={ref}
      onPointerMove={disabled ? undefined : tilt}
      onPointerLeave={disabled ? undefined : reset}
      className={`will-change-transform ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
