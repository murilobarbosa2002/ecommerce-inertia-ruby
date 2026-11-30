import { tv } from "tailwind-variants";

export const segmentedRoot = tv({
  base: "relative inline-flex items-center rounded-control border border-line bg-surface-muted p-0.5",
});

// Polegar que desliza até a opção marcada (mola de 450ms, só depois da
// primeira medição); sem transição com movimento reduzido.
export const segmentedThumb = tv({
  base: "pointer-events-none absolute top-0 left-0 rounded-[calc(var(--radius-control)-2px)] bg-surface opacity-0 shadow-card data-[ready=true]:transition-[transform,width,height,opacity] data-[ready=true]:duration-450 data-[ready=true]:ease-[cubic-bezier(0.3,1.35,0.5,1)] motion-reduce:transition-none",
});

// Altura de 28px dentro do trilho de 32px (DESIGN.md, seção 5).
export const segmentedItem = tv({
  base: "relative z-10 inline-flex h-7 items-center rounded-[calc(var(--radius-control)-2px)] px-3 text-xs font-medium text-fg-muted transition-colors select-none hover:text-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring data-[state=checked]:text-fg disabled:cursor-not-allowed disabled:opacity-55",
});
