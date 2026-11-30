import { useState } from "react";
import { useTranslation } from "react-i18next";

import Select from "@/components/shared/select/Select";

export default function SelectEntry() {
  const { t } = useTranslation();
  const [value, setValue] = useState("");

  return (
    <div className="w-64">
      <Select
        id="gallery-select"
        value={value}
        onValueChange={setValue}
        placeholder={t("admin.designSystem.demo.placeholder")}
        options={[
          { value: "a", label: t("admin.designSystem.demo.optionA") },
          { value: "b", label: t("admin.designSystem.demo.optionB") },
          { value: "c", label: t("admin.designSystem.demo.optionC") },
        ]}
      />
    </div>
  );
}
