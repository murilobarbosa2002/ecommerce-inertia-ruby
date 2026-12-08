export interface AuditEventRecord {
  id: number;
  event_type: string;
  // ISO 8601 (AuditEvent#created_at.iso8601), parseado com `new Date(...)`.
  happened_at: string;
  admin_email: string | null;
  performed_by_admin_email: string | null;
  // Opcionais: só a tela de auditoria completa expõe isso hoje (o feed
  // resumido do dashboard não mostra papel nem IP).
  performed_by_admin_role_name?: string | null;
  // Só preenchido pelo backend quando não há performed_by_admin — fallback
  // pra identificar quem tentou agir mesmo sem um Admin resolvido (ex.
  // login_failed com e-mail inexistente).
  ip_address?: string | null;
  // Só login_failed usa isso hoje (email_address digitado quando a conta
  // não existe) — repassado como veio do backend, sem shape fixo.
  metadata: Record<string, unknown>;
  // Só a tela de auditoria completa usa os campos abaixo (docs/adr/0063).
  key?: string;
  source?: "event" | "change";
  record?: AuditRecordSummary | null;
}

// Mudança de registro (PaperTrail) mostrada na linha do tempo. `label` é o
// nome do registro (e-mail do admin, nome do papel, chave da permissão);
// `secondary` é o papel de uma permissão concedida ou revogada.
export interface AuditRecordSummary {
  entity: "admin" | "role" | "role_permission" | "store_setting";
  action: "created" | "updated" | "deleted";
  label: string | null;
  secondary: string | null;
  change_reason: string | null;
}

export interface AuditFieldChange {
  field: string;
  // Valor sensível (celular): só se sabe que mudou, nunca o valor.
  masked: boolean;
  change: "added" | "changed" | "removed";
  before: string | null;
  after: string | null;
}

export interface AuditEntry extends AuditEventRecord {
  key: string;
  source: "event" | "change";
  record: AuditRecordSummary | null;
}

export interface AuditEntryDetail extends AuditEntry {
  user_agent: string | null;
  // Só mudança de registro tem diff; evento de negócio é nulo.
  changes: AuditFieldChange[] | null;
}
