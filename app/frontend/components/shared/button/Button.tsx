import { useLayoutEffect, useRef } from "react";

import Spinner from "@/components/shared/spinner/Spinner";

import { type ButtonProps } from "./Button.types";
import { button } from "./Button.variants";

export default function Button({
  className,
  intent,
  size,
  fullWidth,
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const restingWidth = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (!loading && ref.current) {
      restingWidth.current = ref.current.getBoundingClientRect().width;
    }
  });

  useLayoutEffect(() => {
    const element = ref.current;
    if (!loading || !element || restingWidth.current === null) return;

    element.style.minWidth = `${String(restingWidth.current)}px`;

    return () => {
      element.style.minWidth = "";
    };
  }, [loading]);

  return (
    <button
      ref={ref}
      className={button({ intent, size, fullWidth, className })}
      disabled={disabled === true || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  );
}
