import { tv } from "tailwind-variants";

export const authBrand = tv({
  slots: {
    root: "flex items-center gap-2.5 text-[15px]",
    mark: "flex size-[34px] shrink-0 items-center justify-center overflow-hidden rounded-[9px] bg-linear-to-br from-accent to-(--glow-edge) text-[15px] font-semibold text-white shadow-[0_8px_24px_-8px_var(--accent)]",
    name: "max-w-[260px] truncate font-semibold text-fg",
  },
});
