// Ordem dos itens da paleta de comandos (docs/adr/0056). Os itens vêm do
// catálogo de páginas (config/quickActions.ts), com a permissão que cada um já
// exige; aqui só se decide em que grupo e em que ordem eles aparecem. Página
// nova do catálogo que não estiver nesta lista não aparece na paleta.
export const GO_TO_ORDER = [
  "dashboard",
  "admins",
  "roles",
  "audit_events",
  "store_settings",
  "profile",
] as const;

export const ACTION_ORDER = ["new_admin", "new_role"] as const;
