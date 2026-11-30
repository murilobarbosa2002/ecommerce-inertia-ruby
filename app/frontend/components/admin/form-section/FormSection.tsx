import { useId } from "react";

import { card } from "@/components/shared/card/Card.variants";

import { type FormSectionProps } from "./FormSection.types";

export default function FormSection({
  title,
  description,
  children,
}: FormSectionProps) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className={card({
        className: "grid gap-4 px-6 py-5.5 md:grid-cols-[240px_1fr] md:gap-7",
      })}
    >
      <header>
        <h2 id={titleId} className="text-sm font-semibold text-fg">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm text-fg-muted">{description}</p>
        )}
      </header>
      <div className="min-w-0 space-y-4">{children}</div>
    </section>
  );
}
