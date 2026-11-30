import { type VariantProps } from "tailwind-variants";

import { type spinner } from "./Spinner.variants";

export type SpinnerProps = VariantProps<typeof spinner> & {
  // Texto que o leitor de tela anuncia; com ele o spinner vira role="status".
  // Sem rótulo é decorativo (aria-hidden): o estado de espera precisa ser
  // comunicado por quem usa, nunca só pela animação.
  label?: string;
  className?: string;
};
