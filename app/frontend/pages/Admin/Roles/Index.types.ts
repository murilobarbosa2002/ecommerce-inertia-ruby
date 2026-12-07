import { type PermissionOption } from "./types";

export interface RoleRow {
  id: number;
  name: string;
  permission_ids: number[];
  permission_keys: string[];
  admins_count: number;
  immutable: boolean;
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

export interface RolesIndexProps {
  roles: {
    records: RoleRow[];
    page: number;
    total_pages: number;
    total_count: number;
  };
  counts: { roles: number; permissions: number };
  permissions: PermissionOption[];
  creating: boolean;
  open_role: OpenRole | null;
}
