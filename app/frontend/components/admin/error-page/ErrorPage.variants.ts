import { tv } from "tailwind-variants";

// Página de erro (DESIGN.md, seção 14): vidro com borda, numeral atrás do
// conteúdo e o conteúdo centralizado.
export const errorPage = tv({
  slots: {
    root: "relative grid min-h-[min(560px,70vh)] place-items-center overflow-hidden rounded-card border border-line px-5 py-12 text-center glass-surface shadow-card",
    body: "relative grid max-w-[520px] justify-items-center",
    tile: "flex size-12 items-center justify-center rounded-[13px] text-white icon-tile",
    title:
      "mt-[18px] mb-2 text-[28px] leading-[1.2] font-semibold tracking-tight text-fg focus:outline-none",
    text: "mb-3.5 max-w-[46ch] text-[13.5px] text-fg-muted",
    meta: "mb-2.5 flex items-center gap-2.5 text-[13.5px] text-fg-muted",
    metaValue:
      "rounded-[7px] border border-field bg-canvas/55 px-[9px] py-[3px] font-mono text-[12.5px] font-medium text-fg",
    suggestions:
      "mt-1.5 mb-2.5 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 text-[13.5px] text-fg-subtle",
    suggestionLink: "font-medium text-accent-text hover:underline",
    actions: "mt-3.5 flex flex-wrap justify-center gap-2.5",
  },
});
