import { type PointerEvent, type ReactNode, useRef } from "react";

import useMotionDisabled from "@/hooks/useMotionDisabled";
import { isHoverPointer, pointerOffset } from "@/lib/motion/pointer";

export interface GlowSurfaceProps {
  children: ReactNode;
  className?: string;
}

export default function GlowSurface({ children, className }: GlowSurfaceProps) {
  const disabled = useMotionDisabled();
  const ref = useRef<HTMLDivElement>(null);

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    const element = ref.current;
    if (!element || !isHoverPointer(event.pointerType)) return;

    const { x, y } = pointerOffset(
      event.clientX,
      event.clientY,
      element.getBoundingClientRect(),
    );
    element.style.setProperty("--mx", `${String(x)}px`);
    element.style.setProperty("--my", `${String(y)}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={disabled ? undefined : follow}
      className={`group/glow relative isolate overflow-hidden ${className ?? ""}`}
    >
      {children}
      {!disabled && (
        <>
          <span
            aria-hidden="true"
            data-glow="fill"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-250 glow-fill group-hover/glow:opacity-100"
          />
          <span
            aria-hidden="true"
            data-glow="edge"
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] glow-edge opacity-0 transition-opacity duration-350 group-hover/glow:opacity-100"
          />
        </>
      )}
    </div>
  );
}
