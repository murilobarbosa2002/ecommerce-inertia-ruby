import { tv } from "tailwind-variants";

export const sidebar = tv({
  // Só desktop: no mobile a navegação vem pelo drawer (MobileNav). Largura de
  // 244px (60px recolhida), respiro e espaço entre blocos de 10px.
  base: "glass-surface-strong sticky top-0 hidden h-screen shrink-0 flex-col gap-2.5 overflow-hidden border-r border-line p-2.5 transition-[width] duration-250 ease-in-out motion-reduce:transition-none lg:flex",
  variants: {
    collapsed: {
      true: "w-15",
      false: "w-61",
    },
  },
  defaultVariants: {
    collapsed: false,
  },
});
