import { type ShortcutTarget } from "@/lib/shortcuts/shortcuts";

export interface ShortcutHintProps {
  // Prefixo à espera da segunda tecla (g ou n); null com a dica escondida.
  prefix: string | null;
  options: ShortcutTarget[];
  // Fora da janela: sem posição fixa e sempre visível, para a galeria de design.
  inline?: boolean;
}
