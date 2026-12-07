import { type LucideIcon } from "lucide-react";
import { type ButtonHTMLAttributes, type Ref } from "react";

export type FilterChipProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> & {
  label: string;
  // Ícone mostrado só enquanto o chip está inativo (no ativo entra o ponto).
  icon?: LucideIcon;
  // Quantas opções estão marcadas: com 1 ou mais o chip fica ativo.
  count?: number;
  // O Popover (Radix Trigger asChild) entrega a ref do gatilho aqui.
  ref?: Ref<HTMLButtonElement>;
};
