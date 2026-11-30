import { CircleAlert } from "lucide-react";

import { type FieldErrorProps } from "./FieldError.types";
import { fieldError } from "./FieldError.variants";

export default function FieldError({ id, children }: FieldErrorProps) {
  return (
    <p id={id} className={fieldError()}>
      <CircleAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
