import { type TFunction } from "i18next";

import Avatar from "@/components/shared/avatar/Avatar";
import Badge from "@/components/shared/badge/Badge";
import { type DataTableColumn } from "@/components/shared/data-table/DataTable.types";
import lastAccessLabel from "@/lib/admins/lastAccessLabel";

import { type AdminDraftRow } from "./Index.types";

function draftName(draft: AdminDraftRow): string {
  return `${draft.first_name ?? ""} ${draft.last_name ?? ""}`.trim();
}

export default function getAdminDraftColumns(
  t: TFunction,
  now: Date,
): DataTableColumn<AdminDraftRow>[] {
  return [
    {
      key: "name",
      header: t("admin.admins.index.nameColumn"),
      render: (draft) => {
        const name = draftName(draft);
        const email = draft.email_address ?? draft.admin_email;
        const untitledLabel = t("admin.admins.draft.untitled");

        return (
          <div className="flex items-center gap-3">
            <Avatar
              name={name === "" ? (email ?? untitledLabel) : name}
              size="sm"
            />
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 truncate font-medium text-fg">
                {name === "" ? untitledLabel : name}
                <Badge tone="warning">
                  {draft.kind === "edit"
                    ? t("admin.admins.draft.kindEdit")
                    : t("admin.admins.draft.kindNew")}
                </Badge>
              </p>
              {email && (
                <p className="truncate font-mono text-xs text-fg-subtle">
                  {email}
                </p>
              )}
            </div>
          </div>
        );
      },
    },
    {
      key: "role_name",
      header: t("admin.admins.index.roleColumn"),
      render: (draft) =>
        draft.role_name ? (
          <Badge tone="brand">{draft.role_name}</Badge>
        ) : (
          <span className="text-fg-subtle">—</span>
        ),
    },
    {
      key: "author_name",
      header: t("admin.admins.draft.authorColumn"),
      render: (draft) => (
        <span className="text-fg-muted">
          {draft.author_name ?? t("admin.admins.draft.authorUnknown")}
        </span>
      ),
    },
    {
      key: "updated_at",
      header: t("admin.admins.draft.updatedColumn"),
      render: (draft) => (
        <span className="font-mono text-fg-muted">
          {lastAccessLabel(draft.updated_at, now, t)}
        </span>
      ),
    },
  ];
}
