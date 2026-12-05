import { type ActivityData } from "@/components/admin/activity-feed/ActivityFeed.types";

export interface DashboardStats {
  total_admins: number;
  admins_without_two_factor: number;
  locked_admins: number;
}

export interface DashboardShowProps {
  stats: DashboardStats;
  // null (não um objeto vazio) quando o admin logado não tem a permissão
  // view_audit_log — distingue "sem permissão" de "tem permissão, mas nada
  // pra mostrar".
  activity: ActivityData | null;
  // Logins com falha dos últimos 7 dias; null sem a permissão view_audit_log
  // (a contagem vem da auditoria), 0 quando tem a permissão e não houve falha.
  failed_logins: number | null;
  quick_action_keys: string[];
}
