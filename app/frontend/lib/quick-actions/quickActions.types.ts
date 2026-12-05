import { type ParseKeys } from "i18next";
import { type LucideIcon } from "lucide-react";

export interface QuickAction {
  // Chave estável salva em Admin#quick_action_keys — nunca renomeada sem
  // migrar o dado já salvo, já que o backend não valida contra este
  // catálogo (ver AdminPanel::QuickActionsController).
  key: string;
  labelKey: ParseKeys;
  icon: LucideIcon;
  href: () => string;
  // Permissão exigida pra a ação aparecer (tanto no dashboard quanto no
  // diálogo de configurar). Sem isso, todo admin vê.
  permission?: string;
  // Prefixo fixo da sequência de teclas (docs/adr/0055): "go" leva a uma página
  // (G + tecla), "new" cria algo (N + tecla).
  kind: "go" | "new";
  // Tecla padrão: uma letra minúscula ou um dígito. A pessoa pode trocar.
  defaultKey: string;
  // Aparece no card enquanto a conta ainda não escolheu nenhuma página.
  defaultPinned?: boolean;
}
