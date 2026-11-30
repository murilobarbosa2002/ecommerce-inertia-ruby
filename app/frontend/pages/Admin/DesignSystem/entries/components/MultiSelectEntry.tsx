import { useState } from "react";
import { useTranslation } from "react-i18next";

import MultiSelect from "@/components/shared/multi-select/MultiSelect";

export default function MultiSelectEntry() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <div className="w-64">
      <MultiSelect
        id="gallery-multi-select"
        label={t("admin.designSystem.demo.multiLabel")}
        options={[
          { value: "a", label: t("admin.designSystem.demo.optionA") },
          { value: "b", label: t("admin.designSystem.demo.optionB") },
          { value: "c", label: t("admin.designSystem.demo.optionC") },
        ]}
        selected={selected}
        onChange={setSelected}
        searchPlaceholder={t("admin.designSystem.demo.search")}
        summary={(options) =>
          options.length === 0
            ? t("admin.designSystem.demo.placeholder")
            : t("admin.designSystem.demo.selectedCount", {
                count: options.length,
              })
        }
      />
    </div>
  );
}
