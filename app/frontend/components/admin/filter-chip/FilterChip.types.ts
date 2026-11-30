import { type ButtonHTMLAttributes, type Ref } from "react";

export type FilterChipProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> & {
  label: string;
  // Quantas opções estão marcadas: com 1 ou mais o chip fica ativo.
  count?: number;
  // O Popover (Radix Trigger asChild) entrega a ref do gatilho aqui.
  ref?: Ref<HTMLButtonElement>;
};
