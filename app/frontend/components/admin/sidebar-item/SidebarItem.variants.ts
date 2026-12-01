import { tv } from "tailwind-variants";

// O item ativo não tem fundo próprio: a pílula deslizante do SidebarNav passa
// por baixo dele (z-10 mantém o texto acima dela).
export const sidebarItem = tv({
  base: "relative z-10 flex items-center gap-3 rounded-control px-3 py-2 text-sm font-medium transition-colors select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
  variants: {
    active: {
      true: "text-accent-text",
      false: "text-fg-muted hover:bg-surface-muted hover:text-fg",
    },
    collapsed: {
      true: "mx-auto size-10 justify-center p-0",
    },
  },
  defaultVariants: {
    active: false,
  },
});

export const sidebarItemCount = tv({
  base: "ml-auto inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-surface-strong px-1.5 font-mono text-xs text-fg-muted tabular-nums",
});
