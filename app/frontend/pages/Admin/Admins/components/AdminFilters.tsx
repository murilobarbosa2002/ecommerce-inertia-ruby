import { useTranslation } from "react-i18next";

import FilterPopover from "@/components/admin/filter-popover/FilterPopover";

import { type RoleOption } from "../types";

export default function AdminFilters({
  roles,
  roleIds,
  twoFactor,
  onRolesChange,
  onTwoFactorChange,
}: {
  roles: RoleOption[];
  roleIds: string[];
  twoFactor: string[];
  onRolesChange: (next: string[]) => void;
  onTwoFactorChange: (next: string[]) => void;
}) {
  const { t } = useTranslation();

  return (
    <>
      <FilterPopover
        label={t("admin.admins.filters.role")}
        options={roles.map((role) => ({
          value: String(role.id),
          label: role.name,
        }))}
        selected={roleIds}
        onChange={onRolesChange}
        clearLabel={t("admin.admins.filters.clear")}
        emptyLabel={t("admin.admins.filters.noRoles")}
      />
      <FilterPopover
        label={t("admin.admins.filters.twoFactor")}
        options={[
          { value: "on", label: t("admin.admins.index.twoFactorOn") },
          { value: "off", label: t("admin.admins.index.twoFactorOff") },
        ]}
        selected={twoFactor}
        onChange={onTwoFactorChange}
        clearLabel={t("admin.admins.filters.clear")}
        emptyLabel={t("admin.admins.filters.noRoles")}
      />
    </>
  );
}
