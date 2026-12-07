import { tv } from "tailwind-variants";

// Mesma superfície do tooltip (Tooltip.variants.ts): vidro fosco branco com
// borda e sombra tingidas de acento no tema claro; vidro profundo com brilho
// e fio de luz (acento em cima, ciano embaixo) no escuro. Os itens entram em
// cascata (menu-stagger, styles/menu.css).
export const dropdownMenuContent = tv({
  base: [
    "relative z-50 min-w-56 origin-(--radix-dropdown-menu-content-transform-origin) menu-stagger rounded-popover border p-1.5 text-fg focus:outline-none",
    "backdrop-blur-xl backdrop-saturate-150",
    "border-accent/20 bg-surface/92 shadow-[0_24px_48px_-16px_rgb(91_75_213/0.4),0_4px_10px_rgb(0_0_0/0.06)]",
    "dark:border-white/10 dark:bg-canvas/88 dark:shadow-[0_24px_56px_-12px_rgb(0_0_0/0.85),0_0_32px_-10px_var(--color-accent)]",
    "before:pointer-events-none before:absolute before:inset-x-4 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-accent before:to-transparent before:opacity-50 dark:before:opacity-100",
    "after:pointer-events-none after:absolute after:inset-x-4 after:bottom-0 after:hidden after:h-px after:bg-linear-to-r after:from-transparent after:via-[rgb(56_189_248/0.7)] after:to-transparent dark:after:block",
  ],
});
