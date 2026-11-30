import { tv } from "tailwind-variants";

export const spinner = tv({
  base: "spinner-ring inline-block shrink-0",
  variants: {
    size: {
      sm: "size-3.5 [--spinner-thickness:2px]",
      md: "size-5 [--spinner-thickness:2px]",
      lg: "size-8 [--spinner-thickness:3px]",
    },
  },
  defaultVariants: {
    size: "md",
  },
});
