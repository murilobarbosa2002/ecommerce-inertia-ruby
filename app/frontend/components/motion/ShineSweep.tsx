import { type ReactNode } from "react";

import useMotionDisabled from "@/hooks/useMotionDisabled";

export interface ShineSweepProps {
  children: ReactNode;
  className?: string;
}

export default function ShineSweep({ children, className }: ShineSweepProps) {
  const disabled = useMotionDisabled();

  return (
    <span
      className={`group/shine relative inline-flex overflow-hidden ${className ?? ""}`}
    >
      {children}
      {!disabled && (
        <span
          aria-hidden="true"
          data-shine="sweep"
          className="pointer-events-none absolute inset-0 translate-x-[-130%] transition-transform duration-0 shine-sweep group-focus-within/shine:translate-x-[130%] group-focus-within/shine:duration-800 group-hover/shine:translate-x-[130%] group-hover/shine:duration-800"
        />
      )}
    </span>
  );
}
