import { type PointerEvent, type ReactNode, useRef } from "react";

import useMotionDisabled from "@/hooks/useMotionDisabled";
import { isHoverPointer, pointerOffset } from "@/lib/motion/pointer";

export interface MagneticProps {
  children: ReactNode;
  className?: string;
}

const PULL_X = 0.18;
const PULL_Y = 0.28;
const round = (value: number) => Math.round(value * 100) / 100;

const FOLLOW_TRANSITION = "transform 150ms ease-out";
const RETURN_TRANSITION = "transform 450ms cubic-bezier(0.3, 1.35, 0.5, 1)";

export default function Magnetic({ children, className }: MagneticProps) {
  const disabled = useMotionDisabled();
  const ref = useRef<HTMLSpanElement>(null);

  const pull = (event: PointerEvent<HTMLSpanElement>) => {
    const element = ref.current;
    if (!element || !isHoverPointer(event.pointerType)) return;

    const rect = element.getBoundingClientRect();
    const { x, y } = pointerOffset(event.clientX, event.clientY, rect);
    element.style.transition = FOLLOW_TRANSITION;
    element.style.transform = `translate(${String(round((x - rect.width / 2) * PULL_X))}px, ${String(round((y - rect.height / 2) * PULL_Y))}px)`;
  };

  const release = () => {
    const element = ref.current;
    if (!element) return;

    element.style.transition = RETURN_TRANSITION;
    element.style.transform = "";
  };

  return (
    <span
      ref={ref}
      onPointerMove={disabled ? undefined : pull}
      onPointerLeave={disabled ? undefined : release}
      className={`inline-flex will-change-transform ${className ?? ""}`}
    >
      {children}
    </span>
  );
}
