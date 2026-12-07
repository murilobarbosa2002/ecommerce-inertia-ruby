import { Check, Lock, Minus } from "lucide-react";
import { type ParseKeys } from "i18next";
import { useTranslation } from "react-i18next";

import Badge from "@/components/shared/badge/Badge";
import { groupPermissions } from "@/config/permissionGroups";

import { type OpenRole } from "../Index.types";
import { type PermissionOption } from "../types";
import RoleAdmins from "./RoleAdmins";

export default function RoleDetail({
  role,
  permissions,
}: {
  role: OpenRole;
  permissions: PermissionOption[];
}) {
  const { t } = useTranslation();
  const isOwner = role.immutable;
  const granted = new Set(role.permission_ids);
  const groups = groupPermissions(permissions);

  return (
    <div className="space-y-5" data-role-detail="">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-fg">
            {role.name}
            {isOwner && (
              <Badge tone="brand" icon={<Lock className="size-3" />}>
                {t("admin.roles.detail.immutable")}
              </Badge>
            )}
          </h2>
          <p className="font-mono text-xs text-fg-subtle">
            {t("admin.roles.index.permissionsCount", {
              count: role.permission_ids.length,
            })}
            {" · "}
            {t("admin.roles.index.adminsCount", { count: role.admins_count })}
          </p>
        </div>
      </header>

      {isOwner && (
        <p className="rounded-control border border-line bg-surface-muted px-3 py-2 text-sm text-fg-muted">
          {t("admin.roles.detail.ownerNote")}
        </p>
      )}

      <section aria-label={t("admin.roles.detail.permissionsTitle")}>
        <h3 className="mb-3 font-mono text-xs font-medium tracking-wide text-fg-subtle uppercase">
          {t("admin.roles.detail.permissionsTitle")}
        </h3>
        <div className="space-y-4">
          {groups.map((group) => (
            <div key={group.id}>
              <h4 className="mb-1.5 text-sm font-medium text-fg">
                {t(`admin.permissions.groups.${group.id}` as ParseKeys)}
              </h4>
              <ul className="divide-y divide-line rounded-control border border-line">
                {group.permissions.map((permission) => {
                  const on = isOwner || granted.has(permission.id);

                  return (
                    <li
                      key={permission.id}
                      data-granted={on}
                      className={`flex items-start gap-3 px-3 py-2 ${on ? "" : "opacity-55"}`}
                    >
                      <span
                        className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
                          on
                            ? "bg-success-soft text-success-text"
                            : "bg-surface-muted text-fg-subtle"
                        }`}
                      >
                        {on ? (
                          <Check className="size-3" aria-hidden="true" />
                        ) : (
                          <Minus className="size-3" aria-hidden="true" />
                        )}
                        <span className="sr-only">
                          {on
                            ? t("admin.roles.detail.granted")
                            : t("admin.roles.detail.notGranted")}
                        </span>
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-xs text-fg">
                          {permission.key}
                        </p>
                        <p className="text-sm text-fg-muted">
                          {permission.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <RoleAdmins role={role} />
    </div>
  );
}
