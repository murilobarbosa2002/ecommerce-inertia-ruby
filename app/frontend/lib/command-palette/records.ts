import { type LucideIcon, ShieldCheck, Users } from "lucide-react";
import { z } from "zod";

import {
  admin_roles_path,
  admin_search_path,
  edit_admin_admin_path,
} from "@/routes";

export const MIN_RECORD_QUERY_LENGTH = 2;
export const RECORD_SEARCH_DEBOUNCE_MS = 250;

const recordsSchema = z.object({
  admins: z.array(
    z.object({
      id: z.number(),
      first_name: z.string(),
      last_name: z.string(),
      email_address: z.string(),
      role_name: z.string(),
    }),
  ),
  roles: z.array(z.object({ id: z.number(), name: z.string() })),
});

export type PaletteRecords = z.infer<typeof recordsSchema>;

export const EMPTY_RECORDS: PaletteRecords = { admins: [], roles: [] };

export type PaletteRecordGroup = "admins" | "roles";

export interface PaletteRecordItem {
  id: string;
  group: PaletteRecordGroup;
  label: string;
  hint: string;
  icon: LucideIcon;
  href: string;
}

// A busca de registros só existe para quem tem alguma das permissões das telas
// de admins e papéis; o servidor repete a checagem por tipo, e isto só evita a
// requisição que voltaria vazia.
export function canSearchRecords(permissions: string[]): boolean {
  return (
    permissions.includes("manage_admins") ||
    permissions.includes("manage_roles")
  );
}

export function shouldSearchRecords(
  query: string,
  permissions: string[],
): boolean {
  return (
    query.trim().length >= MIN_RECORD_QUERY_LENGTH &&
    canSearchRecords(permissions)
  );
}

export async function fetchPaletteRecords(
  query: string,
  signal: AbortSignal,
): Promise<PaletteRecords> {
  const response = await fetch(admin_search_path({ q: query }), {
    headers: { Accept: "application/json" },
    credentials: "same-origin",
    signal,
  });
  const isJson = (response.headers.get("content-type") ?? "").includes(
    "application/json",
  );
  if (!response.ok || !isJson) throw new Error("A busca não respondeu JSON");

  return recordsSchema.parse(await response.json());
}

export function recordItems(records: PaletteRecords): PaletteRecordItem[] {
  return [
    ...records.admins.map((admin) => ({
      id: `admin-${String(admin.id)}`,
      group: "admins" as const,
      label: `${admin.first_name} ${admin.last_name}`.trim(),
      hint: admin.email_address,
      icon: Users,
      href: edit_admin_admin_path(admin.id),
    })),
    ...records.roles.map((role) => ({
      id: `role-${String(role.id)}`,
      group: "roles" as const,
      label: role.name,
      hint: "",
      icon: ShieldCheck,
      href: admin_roles_path({ roles_open: role.id }),
    })),
  ];
}
