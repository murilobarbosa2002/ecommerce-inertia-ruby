import { useTranslation } from "react-i18next";

import Avatar from "@/components/shared/avatar/Avatar";

import { type OpenRole } from "../Index.types";

export default function RoleAdmins({ role }: { role: OpenRole }) {
  const { t } = useTranslation();

  return (
    <section aria-label={t("admin.roles.detail.adminsTitle")}>
      <h3 className="mb-3 font-mono text-xs font-medium tracking-wide text-fg-subtle uppercase">
        {t("admin.roles.detail.adminsTitle")}
      </h3>
      {role.admins === null ? (
        <p className="text-sm text-fg-muted">
          {t("admin.roles.detail.adminsCountOnly", {
            count: role.admins_count,
          })}
        </p>
      ) : role.admins.length === 0 ? (
        <p className="text-sm text-fg-muted">
          {t("admin.roles.detail.adminsEmpty")}
        </p>
      ) : (
        <ul className="space-y-2">
          {role.admins.map((admin) => (
            <li key={admin.id} className="flex items-center gap-3">
              <Avatar name={admin.name} size="sm" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-fg">
                  {admin.name}
                </p>
                <p className="truncate font-mono text-xs text-fg-subtle">
                  {admin.email_address}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
