import { tv } from "tailwind-variants";

export const badge = tv({
  base: "inline-flex items-center gap-1.5 rounded-full font-medium whitespace-nowrap",
  variants: {
    tone: {
      neutral: "bg-surface-muted text-fg-muted",
      brand: "bg-accent-soft text-accent-text",
      success: "bg-success-soft text-success-text",
      warning: "bg-warning-soft text-warning-text",
      danger: "bg-danger-soft text-danger-text",
      info: "bg-info-soft text-info-text",
    },
    // Pílula de 20px (sm) ou 24px (md).
    size: {
      sm: "h-5 px-2 text-xs",
      md: "h-6 px-2.5 text-sm",
    },
  },
  defaultVariants: {
    tone: "neutral",
    size: "sm",
  },
});
