import { type HTMLAttributes, type ReactNode } from "react";
import { type VariantProps } from "tailwind-variants";

import { type badge } from "./Badge.variants";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badge> & {
    // A tag sempre leva ponto ou ícone (DESIGN.md, seção 7): o estado nunca é
    // comunicado só pela cor. `icon` substitui o ponto; `dot={false}` só para
    // quem já traz o próprio indicador dentro do conteúdo.
    dot?: boolean;
    icon?: ReactNode;
  };
