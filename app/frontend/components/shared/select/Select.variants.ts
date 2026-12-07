import { tv } from "tailwind-variants";

export const selectTrigger = tv({
  base: "flex h-8.5 w-full items-center justify-between gap-2 rounded-control border border-field bg-surface px-3 text-sm text-fg transition-colors focus:outline-none focus-visible:border-accent focus-visible:ring-3 focus-visible:ring-accent-soft",
});

export const selectValue = tv({
  base: "min-w-0 flex-1 truncate text-left",
});

export const selectContent = tv({
  base: "z-50 min-w-(--radix-select-trigger-width) glass-surface overflow-hidden rounded-control border border-line shadow-popover",
});

export const selectItem = tv({
  base: "cursor-pointer px-3.5 py-2 text-sm text-fg outline-none data-highlighted:bg-surface-muted",
});
