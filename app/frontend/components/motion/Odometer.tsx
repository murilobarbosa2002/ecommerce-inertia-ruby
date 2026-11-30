import { useEffect, useState } from "react";

import useMotionDisabled from "@/hooks/useMotionDisabled";
import { ODOMETER_DIGITS, tokenizeOdometer } from "@/lib/motion/odometer";

export interface OdometerProps {
  value: string | number;
  className?: string;
}

const LINE_HEIGHT_EM = 1.2;
const DIGIT_DELAY_MS = 90;

export default function Odometer({ value, className }: OdometerProps) {
  const disabled = useMotionDisabled();
  const [settled, setSettled] = useState(disabled);
  const text = String(value);

  useEffect(() => {
    if (disabled) return;

    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => {
        setSettled(true);
      });
    });

    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [disabled]);

  const rolling = settled || disabled;

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        className="inline-flex h-[1.2em] overflow-hidden align-bottom leading-[1.2em]"
      >
        {tokenizeOdometer(text).map((token, index) =>
          token.kind === "digit" ? (
            <span
              key={index}
              data-odometer="digit"
              className="block ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: `translateY(${String(rolling ? -token.digit * LINE_HEIGHT_EM : 0)}em)`,
                transitionProperty: "transform",
                transitionDuration: disabled ? "0ms" : "1300ms",
                transitionDelay: disabled
                  ? "0ms"
                  : `${String(index * DIGIT_DELAY_MS)}ms`,
              }}
            >
              {ODOMETER_DIGITS.map((digit) => (
                <b key={digit} className="block h-[1.2em] font-[inherit]">
                  {digit}
                </b>
              ))}
            </span>
          ) : (
            <span key={index} className="block">
              {token.char}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
