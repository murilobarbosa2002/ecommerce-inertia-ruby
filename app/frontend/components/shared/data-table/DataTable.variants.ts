import { tv } from "tailwind-variants";

export const dataTable = tv({
  slots: {
    root: "glass-surface overflow-hidden rounded-card border border-line shadow-card",
    table: "w-full border-collapse text-left text-sm",
    thead: "bg-surface-muted/60",
    tbody: "divide-y divide-line",
    td: "px-4 py-3 text-fg",
    row: "group relative h-12 cursor-pointer transition-colors hover:bg-surface-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus-ring data-[selected=true]:bg-accent-soft",
    firstCell:
      "relative before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-accent before:opacity-0 before:transition-opacity group-hover:before:opacity-100 group-data-[selected=true]:before:opacity-100",
    arrow:
      "size-4 text-fg-subtle transition-[translate,color] duration-200 group-hover:translate-x-1 group-hover:text-fg motion-reduce:transition-none",
  },
});
