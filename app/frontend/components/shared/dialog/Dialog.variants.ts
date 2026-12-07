import { tv } from "tailwind-variants";

export const dialogOverlay = tv({
  base: "fixed inset-0 z-50 bg-black/50",
});

export const dialogContent = tv({
  base: "fixed top-1/2 left-1/2 z-50 w-full -translate-1/2 glass-surface rounded-modal border border-line p-6 shadow-popover focus:outline-none",
  variants: {
    width: {
      default: "max-w-sm",
      wide: "max-w-lg",
    },
  },
  defaultVariants: { width: "default" },
});
