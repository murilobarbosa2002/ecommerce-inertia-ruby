import { tv } from "tailwind-variants";

export const skeleton = tv({
  base: "skeleton-sweep relative overflow-hidden rounded-control bg-surface-strong",
  variants: {
    shape: {
      block: "",
      circle: "rounded-full",
    },
  },
  defaultVariants: {
    shape: "block",
  },
});
