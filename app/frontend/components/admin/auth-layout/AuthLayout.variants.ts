import { tv } from "tailwind-variants";

export const authLayout = tv({
  slots: {
    main: "relative z-10 grid min-h-screen place-items-center overflow-x-hidden overflow-y-auto p-6 text-fg",
    wrap: "mx-auto grid w-[min(430px,100%)] justify-items-center gap-3.5",
    badge:
      "inline-flex h-6 items-center gap-1.5 rounded-full border border-line-strong bg-surface/70 px-2.5 font-mono text-[11px] leading-[normal] font-medium tracking-[0.06em] text-fg-muted uppercase backdrop-blur-[10px]",
    card: "relative w-full overflow-hidden rounded-2xl border border-line-strong p-7 [--beam-duration:6s] glass-surface-strong header-beam shadow-[0_30px_80px_-30px_rgb(0_0_0/0.7),var(--shadow-card)]",
    tile: "flex size-[42px] items-center justify-center rounded-xl text-white icon-tile",
    title:
      "mt-3.5 mb-1 text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] text-fg",
    description: "mb-[18px] text-[13.5px] text-fg-muted",
    footer: "text-center text-[12.5px] text-fg-subtle",
  },
});
