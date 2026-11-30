import { tv } from "tailwind-variants";

// Chip de filtro (DESIGN.md, seção 7): tracejado quando inativo; ativo = borda
// sólida, accent-soft, ponto de acento e contagem em pílula. Altura de 32px.
export const filterChip = tv({
  base: "inline-flex h-8 items-center gap-2 rounded-control border px-3 text-sm font-medium whitespace-nowrap transition-colors select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
  variants: {
    active: {
      true: "border-accent bg-accent-soft text-accent-text",
      false:
        "border-dashed border-line-strong text-fg-muted hover:bg-surface-muted hover:text-fg",
    },
  },
  defaultVariants: {
    active: false,
  },
});

export const filterChipCount = tv({
  base: "inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-accent px-1.5 font-mono text-xs text-accent-fg tabular-nums",
});
