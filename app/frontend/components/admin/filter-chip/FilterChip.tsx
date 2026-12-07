import { type FilterChipProps } from "./FilterChip.types";
import { filterChip, filterChipCount } from "./FilterChip.variants";

export default function FilterChip({
  label,
  icon: Icon,
  count = 0,
  className,
  ref,
  ...props
}: FilterChipProps) {
  const active = count > 0;

  return (
    <button
      ref={ref}
      type="button"
      data-active={active}
      className={filterChip({ active, className })}
      {...props}
    >
      {!active && Icon ? (
        <Icon className="size-[13px]" aria-hidden="true" />
      ) : null}
      {active && (
        <span
          aria-hidden="true"
          data-filter-dot=""
          className="size-1.5 rounded-full bg-accent"
        />
      )}
      {label}
      {active && (
        <span data-filter-count="" className={filterChipCount()}>
          {count}
        </span>
      )}
    </button>
  );
}
