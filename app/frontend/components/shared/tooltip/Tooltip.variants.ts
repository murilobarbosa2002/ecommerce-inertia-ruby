import { tv } from "tailwind-variants";

// Superfície diferente por tema (DESIGN.md, seção "Tooltip"): no claro, vidro
// fosco branco com borda e sombra tingidas de acento; no escuro, vidro
// profundo com aro de luz (acento em cima, ciano embaixo) e brilho.
export const tooltipContent = tv({
  base: [
    "relative z-50 max-w-xs origin-(--radix-tooltip-content-transform-origin) rounded-control border px-3 py-1.5 text-xs/snug font-medium text-fg select-none",
    "backdrop-blur-xl backdrop-saturate-150",
    "border-accent/20 bg-surface/93 shadow-[0_12px_28px_-10px_rgb(91_75_213/0.4),0_2px_6px_rgb(0_0_0/0.06)]",
    "dark:border-white/10 dark:bg-canvas/88 dark:shadow-[0_14px_32px_-8px_rgb(0_0_0/0.85),0_0_26px_-8px_var(--color-accent)]",
    "before:pointer-events-none before:absolute before:inset-x-3 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-accent before:to-transparent before:opacity-50 dark:before:opacity-100",
    "after:pointer-events-none after:absolute after:inset-x-3 after:bottom-0 after:hidden after:h-px after:bg-linear-to-r after:from-transparent after:via-[rgb(56_189_248/0.7)] after:to-transparent dark:after:block",
  ],
});

export const tooltipArrow = tv({
  base: "fill-surface stroke-accent/20 dark:fill-canvas dark:stroke-white/10",
});
