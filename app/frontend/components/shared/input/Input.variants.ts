import { tv } from "tailwind-variants";

export const input = tv({
  // [&::-webkit-search-cancel-button] remove o X nativo de type="search"
  // (Chrome/Safari) — sem isso ele ignora qualquer cor/token do projeto,
  // sempre azul/preto padrão do navegador, mesmo no tema escuro.
  // Altura de 34px (DESIGN.md, seção 5). Tokens semânticos (docs/adr/0031),
  // trocam sozinhos entre os temas. Foco: borda de acento (o indicador, 3:1
  // contra a superfície) e halo de 3px em accent-soft (só reforço).
  base: "block h-8.5 w-full rounded-control border border-field bg-surface px-3 text-sm text-fg transition-colors placeholder:text-fg-subtle focus:outline-none focus-visible:border-accent focus-visible:ring-3 focus-visible:ring-accent-soft [&::-webkit-search-cancel-button]:appearance-none",
  variants: {
    // border-danger-solid, não danger-text: é a borda em si (indicador de
    // estado de UI, WCAG 1.4.11, mínimo 3:1), não texto — danger-solid é o
    // par já validado contra `surface` em test/styles/tokens.test.ts.
    invalid: {
      true: "border-danger-solid focus-visible:border-danger-solid focus-visible:ring-danger-soft",
    },
  },
});
