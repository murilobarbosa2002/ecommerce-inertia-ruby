import { tv } from "tailwind-variants";

export const commandPalette = tv({
  slots: {
    overlay: "fixed inset-0 z-50 bg-black/50 backdrop-blur-[6px]",
    content:
      "fixed top-[14vh] left-1/2 z-50 w-[min(560px,92vw)] -translate-x-1/2 overflow-hidden rounded-[14px] border border-line-strong bg-surface shadow-[0_40px_100px_-20px_rgb(0_0_0/0.75),0_0_0_1px_var(--accent-soft),0_0_60px_-10px_var(--accent)] focus:outline-none",
  },
});
