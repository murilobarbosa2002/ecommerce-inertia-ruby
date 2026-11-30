import { type SpinnerProps } from "./Spinner.types";
import { spinner } from "./Spinner.variants";

export default function Spinner({ size, label, className }: SpinnerProps) {
  return (
    <span
      data-spinner=""
      role={label ? "status" : undefined}
      aria-hidden={label ? undefined : true}
      className={spinner({ size, className })}
    >
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}
