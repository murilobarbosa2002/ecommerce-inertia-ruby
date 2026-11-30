import { tv } from "tailwind-variants";

// Erro com ícone e texto: nunca só a cor da borda (DESIGN.md, seção 7).
export const fieldError = tv({
  base: "mt-1.5 flex items-start gap-1.5 text-sm text-danger-text",
});
