import { tv } from "tailwind-variants";

// Trilho com borda `field`; ligado = acento; desabilitado a 55%
// (DESIGN.md, seção 7).
export const switchRoot = tv({
  base: "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-field bg-surface-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas data-[state=checked]:border-accent data-[state=checked]:bg-accent disabled:cursor-not-allowed disabled:opacity-55",
});

export const switchThumb = tv({
  base: "block size-3.5 translate-x-0.5 rounded-full bg-fg-muted shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.3,1.35,0.5,1)] data-[state=checked]:translate-x-4.5 data-[state=checked]:bg-accent-fg motion-reduce:transition-none",
});
