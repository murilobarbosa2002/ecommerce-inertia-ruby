import { tv } from "tailwind-variants";

export const commandPaletteBody = tv({
  slots: {
    input:
      "h-[50px] w-full border-b border-line bg-transparent px-4 text-[15px] text-fg outline-none placeholder:text-fg-subtle",
    list: "max-h-[min(60vh,420px)] overflow-x-hidden overflow-y-auto pt-1.5 pb-2",
    empty: "px-4 py-6 text-center text-[13.5px] text-fg-muted",
  },
});
