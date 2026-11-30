import { useState } from "react";
import { useTranslation } from "react-i18next";

import FilterChip from "@/components/admin/filter-chip/FilterChip";
import FilterPopover from "@/components/admin/filter-popover/FilterPopover";

import GalleryExample from "../../components/GalleryExample";
import GalleryVariant from "../../components/GalleryVariant";

export default function FilterPopoverEntry() {
  const { t } = useTranslation();
  const [roles, setRoles] = useState<string[]>(["support"]);
  const [none, setNone] = useState<string[]>([]);

  return (
    <div className="space-y-6">
      <GalleryExample label={t("admin.designSystem.sections.states")}>
        <GalleryVariant name={t("admin.designSystem.demo.chipInactive")}>
          <FilterChip label={t("admin.designSystem.demo.role")} />
        </GalleryVariant>
        <GalleryVariant name={t("admin.designSystem.demo.chipActive")}>
          <FilterChip label={t("admin.designSystem.demo.role")} count={2} />
        </GalleryVariant>
      </GalleryExample>

      <GalleryExample label={t("admin.designSystem.sections.variants")}>
        <FilterPopover
          label={t("admin.designSystem.demo.role")}
          options={[
            { value: "owner", label: t("admin.designSystem.demo.role1") },
            { value: "support", label: t("admin.designSystem.demo.role2") },
            { value: "finance", label: t("admin.designSystem.demo.role3") },
          ]}
          selected={roles}
          onChange={setRoles}
          clearLabel={t("admin.designSystem.demo.clear")}
          emptyLabel={t("admin.designSystem.demo.noOptions")}
        />
        <FilterPopover
          label={t("admin.designSystem.demo.status")}
          options={[]}
          selected={none}
          onChange={setNone}
          clearLabel={t("admin.designSystem.demo.clear")}
          emptyLabel={t("admin.designSystem.demo.noOptions")}
        />
      </GalleryExample>
    </div>
  );
}
