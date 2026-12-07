import { type TFunction } from "i18next";

import Avatar from "@/components/shared/avatar/Avatar";
import Badge from "@/components/shared/badge/Badge";
import { type DataTableColumn } from "@/components/shared/data-table/DataTable.types";
import lastAccessLabel from "@/lib/admins/lastAccessLabel";

import { type AdminRow } from "./Index.types";

export default function getAdminColumns(
  t: TFunction,
  now: Date,
): DataTableColumn<AdminRow>[] {
  return [
    {
      key: "name",
      header: t("admin.admins.index.nameColumn"),
      sortable: true,
      render: (admin) => (
        <div className="flex items-center gap-3">
          <Avatar name={`${admin.first_name} ${admin.last_name}`} size="sm" />
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 truncate font-medium text-fg">
              {admin.first_name} {admin.last_name}
              {admin.locked && (
                <Badge tone="danger">{t("admin.admins.index.blocked")}</Badge>
              )}
              {admin.has_draft && (
                <Badge tone="warning">{t("admin.admins.draft.badge")}</Badge>
              )}
            </p>
            <p className="truncate font-mono text-xs text-fg-subtle">
              {admin.email_address}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "role_name",
      header: t("admin.admins.index.roleColumn"),
      sortable: true,
      render: (admin) => <Badge tone="brand">{admin.role_name}</Badge>,
    },
    {
      key: "two_factor",
      header: t("admin.admins.index.twoFactorColumn"),
      render: (admin) =>
        admin.two_factor_enabled ? (
          <Badge tone="success">{t("admin.admins.index.twoFactorOn")}</Badge>
        ) : (
          <Badge tone="warning">{t("admin.admins.index.twoFactorOff")}</Badge>
        ),
    },
    {
      key: "last_login_at",
      header: t("admin.admins.index.lastAccessColumn"),
      render: (admin) => (
        <span className="font-mono text-fg-muted">
          {admin.last_login_at
            ? lastAccessLabel(admin.last_login_at, now, t)
            : t("admin.admins.index.neverAccessed")}
        </span>
      ),
    },
  ];
}
