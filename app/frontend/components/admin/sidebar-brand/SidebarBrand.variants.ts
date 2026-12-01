import { tv } from "tailwind-variants";

// Marca da loja (DESIGN.md, seção 4): logo de 26px, com o degradê do acento ao
// ciano quando não há logo, e o nome ao lado; sem linha divisória.
export const sidebarBrand = tv({
  slots: {
    root: "flex w-full items-center gap-2.5 rounded-control p-1.5 text-left",
    mark: "flex size-6.5 shrink-0 items-center justify-center overflow-hidden rounded-[7px] bg-linear-to-br from-accent to-(--glow-edge) text-xs font-semibold text-white",
    name: "block truncate text-[13.5px] font-medium text-fg",
    subtitle: "block truncate text-[11.5px] text-fg-subtle",
  },
  variants: {
    collapsed: {
      true: { root: "justify-center p-1.5" },
    },
    bordered: {
      true: { root: "border-b border-line rounded-none" },
    },
  },
});
