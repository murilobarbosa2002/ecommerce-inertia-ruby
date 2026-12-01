import { tv } from "tailwind-variants";

// O item ativo não tem fundo próprio: a pílula deslizante do SidebarNav passa
// por baixo dele (z-10 mantém o texto acima dela). 32px de altura, ícone de
// 17px, raio de 7px (DESIGN.md, seções 5 e 6).
export const sidebarItem = tv({
  base: "relative z-10 flex h-8 w-full items-center gap-2.5 overflow-hidden rounded-[7px] px-2 text-[13.5px] whitespace-nowrap transition-colors select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
  variants: {
    active: {
      true: "text-fg",
      false: "text-fg-muted hover:bg-surface-muted hover:text-fg",
    },
    collapsed: {
      true: "justify-center px-0",
    },
  },
  defaultVariants: {
    active: false,
  },
});

export const sidebarItemCount = tv({
  base: "ml-auto font-mono text-[11px] leading-[normal] text-fg-subtle tabular-nums",
});
