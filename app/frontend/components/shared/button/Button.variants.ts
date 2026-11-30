import { tv } from "tailwind-variants";

export const button = tv({
  // select-none: texto de botão é ação, não conteúdo pra selecionar/copiar —
  // sem isso, clicar perto do texto mostra o cursor nativo de seleção do
  // navegador, dando impressão de campo editável.
  // Foco: anel de 2px na cor cheia do token (3:1 contra o fundo, validado em
  // test/styles/tokens.test.ts) com offset, em vez de um halo translúcido.
  // Pressionado encolhe a 97% (DESIGN.md, seção 7).
  base: "inline-flex items-center justify-center gap-2 rounded-control font-medium whitespace-nowrap transition duration-150 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas active:scale-97 disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100",
  variants: {
    intent: {
      // Filete interno claro, sombra de acento e brilho que varre no hover
      // (utilitário button-shine, em styles/motion.css).
      primary:
        "button-shine relative overflow-hidden bg-accent text-accent-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_6px_18px_-8px_var(--accent)] hover:bg-accent-hover",
      secondary:
        "border border-line-strong bg-surface-muted text-fg hover:bg-surface-strong",
      outline:
        "border border-line-strong bg-surface text-fg hover:bg-surface-muted",
      danger:
        "bg-danger-solid text-accent-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.18)] hover:brightness-90",
      // Só para botão de ícone: ação com texto nunca é ghost (DESIGN.md,
      // seção 7). Sem fundo até o hover.
      ghost: "text-fg-muted hover:bg-surface-muted hover:text-fg",
    },
    // Alturas de controle: 32px (padrão) e 40px (botão de largura total das
    // telas de acesso); o botão só de ícone é quadrado de 30px.
    size: {
      sm: "h-7 px-2.5 text-xs",
      md: "h-8 px-3.5 text-sm",
      lg: "h-10 px-5 text-sm",
      icon: "size-7.5 p-0 text-sm",
    },
    fullWidth: {
      true: "w-full",
    },
  },
  defaultVariants: {
    intent: "primary",
    size: "md",
  },
});
