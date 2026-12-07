import { type AdminDraft, type RoleOption } from "./types";

export interface AdminRow {
  id: number;
  email_address: string;
  first_name: string;
  last_name: string;
  phone: string | null;
  role_id: number;
  role_name: string;
  two_factor_enabled: boolean;
  locked: boolean;
  // Tem rascunho não publicado deste admin (docs/adr/0060).
  has_draft: boolean;
  // Instante ISO do último login bem-sucedido; nulo se a pessoa nunca entrou.
  last_login_at: string | null;
}

// Linha da aba "Rascunhos": o rascunho em si, com o papel e (se for edição)
// o e-mail do admin a que ele se refere.
export interface AdminDraftRow extends AdminDraft {
  role_name: string | null;
  admin_email: string | null;
}

export type AdminStatus =
  "all" | "active" | "blocked" | "no_two_factor" | "draft";

// Contagem de cada aba sobre todos os admins (ignora busca e filtros).
export interface AdminCounts {
  all: number;
  active: number;
  blocked: number;
  no_two_factor: number;
  two_factor: number;
  drafts: number;
}

export interface AdminActivityEvent {
  id: number;
  event_type: string;
  happened_at: string;
}

interface Page {
  page: number;
  total_pages: number;
  total_count: number;
}

// "kind" diz o que há em records: admins (abas normais) ou rascunhos (aba
// "Rascunhos").
export type AdminsPage =
  | (Page & { kind: "admins"; records: AdminRow[] })
  | (Page & { kind: "drafts"; records: AdminDraftRow[] });

export interface AdminsIndexProps {
  admins: AdminsPage;
  counts: AdminCounts;
  roles: RoleOption[];
  // Admin cujo detalhe está aberto (?admins_open=ID); nulo se nenhum.
  open_admin_id: number | null;
  // Atividade recente do admin aberto; nulo sem a permissão view_audit_log.
  activity: AdminActivityEvent[] | null;
}
