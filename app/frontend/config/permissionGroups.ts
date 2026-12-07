import { type PermissionOption } from "@/pages/Admin/Roles/types";

export type PermissionGroupId =
  "admins" | "roles" | "audit" | "store" | "other";

// Áreas do painel a que cada permissão pertence, na ordem em que aparecem na
// matriz de um papel. Permissão nova que ninguém classificou cai em "other"
// (nunca some da tela).
const GROUP_KEYS: Record<Exclude<PermissionGroupId, "other">, string[]> = {
  admins: ["manage_admins", "reset_two_factor", "delete_admin"],
  roles: ["manage_roles"],
  audit: ["view_audit_log"],
  store: ["manage_store_settings"],
};

const GROUP_ORDER: PermissionGroupId[] = [
  "admins",
  "roles",
  "audit",
  "store",
  "other",
];

export interface PermissionGroup {
  id: PermissionGroupId;
  permissions: PermissionOption[];
}

function groupOf(key: string): PermissionGroupId {
  const found = (
    Object.entries(GROUP_KEYS) as [PermissionGroupId, string[]][]
  ).find(([, keys]) => keys.includes(key));

  return found ? found[0] : "other";
}

export function groupPermissions(
  permissions: PermissionOption[],
): PermissionGroup[] {
  return GROUP_ORDER.map((id) => ({
    id,
    permissions: permissions
      .filter((permission) => groupOf(permission.key) === id)
      .sort((a, b) => {
        const keys = id === "other" ? [] : GROUP_KEYS[id];
        return keys.indexOf(a.key) - keys.indexOf(b.key);
      }),
  })).filter((group) => group.permissions.length > 0);
}
