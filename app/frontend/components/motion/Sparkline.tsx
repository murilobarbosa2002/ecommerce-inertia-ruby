import { useId, useRef, useState } from "react";

import useIsVisible from "@/hooks/useIsVisible";
import useMotionDisabled from "@/hooks/useMotionDisabled";
import { buildSparkline } from "@/lib/motion/sparkline";

export type SparklineTone = "accent" | "success" | "danger" | "muted";

export interface SparklineProps {
  values: number[];
  label: string;
  tone?: SparklineTone;
  className?: string;
}

const VIEWBOX_HEIGHT = 34;

const toneClass: Record<SparklineTone, string> = {
  accent: "text-accent",
  success: "text-success-solid",
  danger: "text-danger-solid",
  muted: "text-fg-subtle",
};

export default function Sparkline({
  values,
  label,
  tone = "accent",
  className,
}: SparklineProps) {
  const disabled = useMotionDisabled();
  const ref = useRef<HTMLDivElement>(null);
  const visible = useIsVisible(ref);
  const [revealed, setRevealed] = useState(false);
  const gradientId = useId();
  const geometry = buildSparkline(values);

  if (visible && !revealed) setRevealed(true);

  if (!geometry) return null;

  const shown = disabled || revealed;

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className={`relative h-[34px] w-full ${toneClass[tone]} ${className ?? ""}`}
    >
      <svg
        aria-hidden="true"
        viewBox={`0 0 100 ${String(VIEWBOX_HEIGHT)}`}
        preserveAspectRatio="none"
        data-sparkline={shown ? "revealed" : "hidden"}
        className={`block size-full overflow-visible ${shown ? (disabled ? "" : "sparkline-reveal") : "sparkline-hidden"}`}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.35" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={geometry.area} fill={`url(#${gradientId})`} />
        <path
          d={geometry.line}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="sparkline-line"
        />
      </svg>
      <span
        aria-hidden="true"
        data-sparkline="dot"
        className={`absolute size-1.5 -translate-1/2 rounded-full bg-current ${disabled ? "" : "sparkline-dot"}`}
        style={{
          left: `${String(geometry.last.x)}%`,
          top: `${String((geometry.last.y / VIEWBOX_HEIGHT) * 100)}%`,
          opacity: shown ? 1 : 0,
        }}
      >
        {!disabled && (
          <span
            data-sparkline="pulse"
            className="absolute inset-0 sparkline-ping rounded-full bg-current"
            style={{ animationPlayState: visible ? "running" : "paused" }}
          />
        )}
      </span>
    </div>
  );
}
