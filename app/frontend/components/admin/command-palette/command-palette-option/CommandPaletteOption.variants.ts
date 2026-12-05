import { tv } from "tailwind-variants";

export const commandPaletteOption = tv({
  base: "mx-1.5 flex items-center gap-2.5 rounded-lg px-2.5 py-[9px] text-[13.5px] text-fg-muted transition duration-150 aria-selected:translate-x-[3px] aria-selected:bg-linear-to-r aria-selected:from-accent-soft aria-selected:to-surface-strong aria-selected:text-fg motion-reduce:transition-none motion-reduce:aria-selected:translate-x-0",
});
