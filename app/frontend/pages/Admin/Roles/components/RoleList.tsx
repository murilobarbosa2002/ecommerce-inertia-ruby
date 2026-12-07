import { Lock, ShieldCheck, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

import Badge from "@/components/shared/badge/Badge";

import { type RoleRow } from "../Index.types";

export default function RoleList({
  roles,
  openRoleId,
  isLoading,
  onSelect,
}: {
  roles: RoleRow[];
  openRoleId: number | null;
  isLoading: boolean;
  onSelect: (id: number) => void;
}) {
  const { t } = useTranslation();

  return (
    <ul
      aria-label={t("admin.roles.index.listLabel")}
      aria-busy={isLoading}
      className="space-y-2"
    >
      {roles.map((role) => {
        const active = role.id === openRoleId;

        return (
          <li key={role.id}>
            <button
              type="button"
              aria-current={active ? "true" : undefined}
              onClick={() => {
                onSelect(role.id);
              }}
              className={`flex w-full items-center gap-3 rounded-card border px-4 py-3 text-left transition-colors ${
                active
                  ? "border-accent bg-accent-soft"
                  : "border-line bg-surface hover:border-line-strong"
              }`}
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-control bg-surface-muted text-fg-muted">
                <ShieldCheck className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 font-medium text-fg">
                  <span className="truncate">{role.name}</span>
                  {role.has_draft && (
                    <Badge tone="warning">{t("admin.roles.draft.badge")}</Badge>
                  )}
                  {role.immutable && (
                    <Lock
                      className="size-3 shrink-0 text-fg-subtle"
                      aria-label={t("admin.roles.detail.immutable")}
                    />
                  )}
                </span>
                <span className="block font-mono text-xs text-fg-subtle">
                  {t("admin.roles.index.permissionsCount", {
                    count: role.permission_keys.length,
                  })}
                </span>
              </span>
              <span
                className="flex items-center gap-1 font-mono text-xs text-fg-muted"
                title={t("admin.roles.index.adminsCount", {
                  count: role.admins_count,
                })}
              >
                <Users className="size-3.5" aria-hidden="true" />
                {role.admins_count}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
