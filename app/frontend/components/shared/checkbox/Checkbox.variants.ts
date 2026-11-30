import { tv } from "tailwind-variants";

// 16px, borda `field`; marcada = acento com brilho (DESIGN.md, seção 7).
export const checkbox = tv({
  base: "flex size-4 shrink-0 items-center justify-center rounded-sm border border-field bg-surface transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas data-[state=checked]:border-accent data-[state=checked]:bg-accent data-[state=checked]:shadow-[0_0_10px_-2px_var(--accent)] disabled:cursor-not-allowed disabled:opacity-55",
});
