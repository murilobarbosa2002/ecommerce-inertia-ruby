import { useState } from "react";
import { useTranslation } from "react-i18next";

import TimeInput from "@/components/shared/time-input/TimeInput";

export default function TimeInputEntry() {
  const { t } = useTranslation();
  const [value, setValue] = useState("");

  return (
    <div className="w-40">
      <TimeInput
        id="gallery-time-input"
        value={value}
        onChange={setValue}
        placeholder={t("admin.designSystem.demo.time")}
      />
    </div>
  );
}
