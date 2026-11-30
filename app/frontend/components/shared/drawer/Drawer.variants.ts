import { tv } from "tailwind-variants";

export const drawerOverlay = tv({
  base: "fixed inset-0 z-50 bg-black/50 backdrop-blur-[6px]",
});

export const drawerContent = tv({
  base: "glass-surface fixed z-50 overflow-y-auto border-line p-6 shadow-popover focus:outline-none",
  variants: {
    placement: {
      bottom: "inset-x-0 bottom-0 max-h-[80vh] rounded-t-card border-t",
      side: "inset-y-0 right-0 w-[400px] max-w-full border-l",
    },
  },
  defaultVariants: {
    placement: "bottom",
  },
});
