export interface QuickActionsProps {
  permissions: string[];
  // Teclas de atalho da conta (docs/adr/0055): interruptor geral e a sequência
  // salva de cada página.
  shortcuts: { enabled: boolean; bindings: Record<string, string> };
  // Chaves salvas em Admin#quick_action_keys ([] = "nunca configurou",
  // interpretado como "mostra todas as permitidas").
  quickActionKeys: string[];
  className?: string;
}
