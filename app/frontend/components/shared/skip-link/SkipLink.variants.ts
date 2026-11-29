import { tv } from "tailwind-variants";

export const skipLink = tv({
  // sr-only até receber foco: invisível pra quem usa mouse, primeiro item
  // da ordem de Tab pra quem usa teclado. Espaçamento só com prefixo focus:,
  // porque not-sr-only zera o padding; fundo de marca (accent, mesmo par
  // de contraste validado do botão primário) pra destacar sobre qualquer
  // superfície.
  base: "sr-only rounded-control bg-accent text-sm font-semibold text-accent-fg shadow-card focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
});
