import { tv } from "tailwind-variants";

// relative: o traço deslizante é posicionado em relação à lista.
export const tabsList = tv({
  base: "relative mb-6 flex gap-1 border-b border-line",
});

// Traço de 2px na base da lista. bg-accent: par já validado contra
// surface/canvas em test/styles/tokens.test.ts (3:1, WCAG 1.4.11) — a aba
// ativa também muda a cor do texto (fg vs fg-muted), então o traço não é o
// único indicador de estado. Mola: cubic-bezier(.3, 1.35, .5, 1), 450ms
// (DESIGN.md, seção 9); só anima depois da primeira medição (data-ready).
export const tabsIndicator = tv({
  base: "pointer-events-none absolute bottom-0 left-0 h-0.5 origin-left bg-accent opacity-0 data-[ready=true]:transition-[transform,width,opacity] data-[ready=true]:duration-450 data-[ready=true]:ease-[cubic-bezier(0.3,1.35,0.5,1)] motion-reduce:transition-none",
});

// Aba de 42px (DESIGN.md, seção 5).
export const tabsTrigger = tv({
  base: "group inline-flex h-10.5 items-center gap-2 rounded-sm px-1 text-sm font-medium text-fg-muted transition-colors hover:text-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring data-[state=active]:text-fg",
});

export const tabsCount = tv({
  base: "inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-surface-strong px-1.5 font-mono text-xs text-fg-muted tabular-nums group-data-[state=active]:bg-accent-soft",
});

export const tabsContent = tv({
  base: "focus:outline-none",
});
