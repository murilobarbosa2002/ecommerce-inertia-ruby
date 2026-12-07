import { type RoleOption } from "./types";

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
  // Instante ISO do último login bem-sucedido; nulo se a pessoa nunca entrou.
  last_login_at: string | null;
}

export type AdminStatus = "all" | "active" | "blocked" | "no_two_factor";

// Contagem de cada aba sobre todos os admins (ignora busca e filtros).
export interface AdminCounts {
  all: number;
  active: number;
  blocked: number;
  no_two_factor: number;
  two_factor: number;
}

export interface AdminActivityEvent {
  id: number;
  event_type: string;
  happened_at: string;
}

export interface AdminsIndexProps {
  admins: {
    records: AdminRow[];
    page: number;
    total_pages: number;
    total_count: number;
  };
  counts: AdminCounts;
  roles: RoleOption[];
  // Admin cujo detalhe está aberto (?admins_open=ID); nulo se nenhum.
  open_admin_id: number | null;
  // Atividade recente do admin aberto; nulo sem a permissão view_audit_log.
  activity: AdminActivityEvent[] | null;
}
