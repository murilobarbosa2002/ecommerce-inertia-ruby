import { tv } from "tailwind-variants";

export const pageHeader = tv({
  slots: {
    root: "relative isolate mb-4.5 overflow-hidden rounded-card border bg-surface px-5.5 pt-5.5 pb-5 shadow-card",
    top: "relative flex flex-wrap items-start gap-4 min-[901px]:flex-nowrap",
    main: "min-w-0 flex-1",
    eyebrow:
      "flex items-center gap-2.5 font-mono text-[11.5px] leading-[normal] font-medium tracking-[0.06em] text-fg-subtle uppercase",
    title:
      "mt-1.5 bg-linear-to-b from-fg from-30% to-fg-muted bg-clip-text font-semibold tracking-[-0.02em] text-transparent",
    description: "mt-1.5 max-w-[62ch] text-[13.5px] text-fg-muted",
    actions:
      "flex flex-none flex-wrap items-center justify-end gap-2 max-[900px]:w-full max-[900px]:justify-start",
    metrics:
      "relative mt-4.5 flex flex-wrap items-center gap-x-5.5 gap-y-1.5 border-t border-line-strong/70 pt-3.5 text-[13.5px] text-fg-muted",
    metric: "inline-flex items-center gap-[7px]",
    metricValue: "font-mono font-medium text-fg",
    tabs: "relative -mx-5.5 -mb-5 mt-4 border-t border-line px-3.5 **:data-tabs-count:text-[11px] **:[[role=tab]]:px-3 **:[[role=tab]]:text-[13.5px] **:[[role=tablist]]:mb-0 **:[[role=tablist]]:gap-0.5 **:[[role=tablist]]:border-b-0",
  },
  variants: {
    variant: {
      hero: { root: "header-beam", title: "text-[30px] leading-[1.15]" },
      list: { root: "header-ring", title: "text-[26px] leading-[1.15]" },
      form: { root: "header-ring", title: "text-[26px] leading-[1.15]" },
    },
  },
  defaultVariants: { variant: "list" },
});
