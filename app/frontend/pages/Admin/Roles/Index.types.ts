import { type PermissionOption } from "./types";

export interface RoleRow {
  id: number;
  name: string;
  permission_ids: number[];
  permission_keys: string[];
  admins_count: number;
  immutable: boolean;
  has_draft: boolean;
}

export interface RoleMember {
  id: number;
  name: string;
  email_address: string;
}

// Papel aberto no detalhe (?roles_open=ID). `admins` é nulo para quem não tem
// manage_admins: nesse caso só a contagem é exibida.
export interface OpenRole {
  id: number;
  name: string;
  permission_ids: number[];
  permission_keys: string[];
  admins_count: number;
  immutable: boolean;
  admins: RoleMember[] | null;
}

// Rascunho de papel salvo no servidor (docs/adr/0062). "new" vem do editor de
// papel novo; "edit" é de um papel existente (role_id). Campo nulo = a pessoa
// ainda não mexeu nele.
export interface RoleDraft {
  id: number;
  kind: "new" | "edit";
  role_id: number | null;
  role_name: string | null;
  name: string | null;
  permission_ids: number[] | null;
  change_reason: string | null;
  author_name: string | null;
  // Instante ISO da última gravação.
  updated_at: string;
}

interface Page {
  page: number;
  total_pages: number;
  total_count: number;
}

export interface RolesIndexProps {
  roles:
    | ({ kind: "roles"; records: RoleRow[] } & Page)
    | ({ kind: "drafts"; records: RoleDraft[] } & Page);
  counts: { roles: number; permissions: number; drafts: number };
  permissions: PermissionOption[];
  creating: boolean;
  open_role: OpenRole | null;
  draft: RoleDraft | null;
}
