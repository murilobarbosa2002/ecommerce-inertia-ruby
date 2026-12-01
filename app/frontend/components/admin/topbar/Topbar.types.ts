import { type ReactNode } from "react";

import { type BarActionState } from "@/components/admin/panel-layout/BarActionContext";

export interface TopbarProps {
  breadcrumbs: string[];
  // Botão de menu do mobile, à esquerda do breadcrumb.
  leading?: ReactNode;
  // Ação principal da tela, mostrada quando o cabeçalho da página rola pra fora.
  action?: BarActionState;
  // Ações do lado direito (tema, menu do usuário).
  children?: ReactNode;
}
