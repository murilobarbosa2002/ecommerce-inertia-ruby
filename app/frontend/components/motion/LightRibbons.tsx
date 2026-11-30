import { useEffect, useRef } from "react";

import useIsVisible from "@/hooks/useIsVisible";
import useMotionDisabled from "@/hooks/useMotionDisabled";
import { isHoverPointer, pointerRatio } from "@/lib/motion/pointer";

export interface LightRibbonsProps {
  className?: string;
}

const RIBBONS = [
  {
    d: "M0 70 C 80 20, 140 110, 220 62 S 340 24, 400 58",
    opacity: 0.9,
    delay: "0s",
  },
  {
    d: "M0 84 C 90 40, 150 120, 230 78 S 340 42, 400 74",
    opacity: 0.6,
    delay: "-3s",
  },
  {
    d: "M0 56 C 70 8, 150 96, 210 46 S 330 12, 400 40",
    opacity: 0.4,
    delay: "-6s",
  },
] as const;

function RibbonLayer({ className }: LightRibbonsProps) {
  const ref = useRef<SVGSVGElement>(null);
  const visible = useIsVisible(ref);

  useEffect(() => {
    const svg = ref.current;
    const host = svg?.parentElement;
    if (!svg || !host) return;

    const bend = (event: PointerEvent) => {
      if (!isHoverPointer(event.pointerType)) return;
      const { y } = pointerRatio(
        event.clientX,
        event.clientY,
        host.getBoundingClientRect(),
      );
      svg.style.setProperty("--bend", String(y * 2));
    };
    const straighten = () => {
      svg.style.setProperty("--bend", "0");
    };

    host.addEventListener("pointermove", bend);
    host.addEventListener("pointerleave", straighten);

    return () => {
      host.removeEventListener("pointermove", bend);
      host.removeEventListener("pointerleave", straighten);
    };
  }, []);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      data-ribbons={visible ? "running" : "paused"}
      viewBox="0 0 400 120"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 size-full ribbon-bend ribbon-mask ${className ?? ""}`}
    >
      {RIBBONS.map((ribbon) => (
        <path
          key={ribbon.d}
          d={ribbon.d}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity={ribbon.opacity}
          className="ribbon-wave"
          style={{
            animationDelay: ribbon.delay,
            animationPlayState: visible ? "running" : "paused",
          }}
        />
      ))}
    </svg>
  );
}

export default function LightRibbons(props: LightRibbonsProps) {
  const disabled = useMotionDisabled();

  return disabled ? null : <RibbonLayer {...props} />;
}
