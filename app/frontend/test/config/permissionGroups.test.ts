import { describe, expect, it } from "vitest";

import { groupPermissions } from "@/config/permissionGroups";

const permission = (id: number, key: string) => ({
  id,
  key,
  description: key,
});

describe("groupPermissions", () => {
  it("agrupa por área, na ordem do painel, e ordena dentro do grupo", () => {
    const groups = groupPermissions([
      permission(1, "view_audit_log"),
      permission(2, "delete_admin"),
      permission(3, "manage_admins"),
      permission(4, "manage_roles"),
    ]);

    expect(groups.map((group) => group.id)).toEqual([
      "admins",
      "roles",
      "audit",
    ]);
    expect(groups[0].permissions.map((p) => p.key)).toEqual([
      "manage_admins",
      "delete_admin",
    ]);
  });

  it("permissão que ninguém classificou cai em 'other', nunca some", () => {
    const groups = groupPermissions([
      permission(1, "manage_admins"),
      permission(2, "nova_permissao"),
    ]);

    expect(groups[groups.length - 1]).toMatchObject({
      id: "other",
      permissions: [{ key: "nova_permissao" }],
    });
  });

  it("não devolve grupo vazio", () => {
    expect(groupPermissions([permission(1, "manage_roles")])).toHaveLength(1);
  });
});
