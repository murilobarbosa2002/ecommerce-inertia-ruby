import { useState } from "react";
import { useTranslation } from "react-i18next";

import SegmentedControl from "@/components/shared/segmented-control/SegmentedControl";

import GalleryExample from "../../components/GalleryExample";

const PERIODS = ["7d", "30d", "90d"];

export default function SegmentedControlEntry() {
  const { t } = useTranslation();
  const [period, setPeriod] = useState("30d");

  return (
    <div className="space-y-6">
      <GalleryExample label={t("admin.designSystem.sections.variants")}>
        <SegmentedControl
          label={t("admin.designSystem.demo.periodLabel")}
          value={period}
          onValueChange={setPeriod}
          options={PERIODS.map((value) => ({ value, label: value }))}
        />
      </GalleryExample>
      <GalleryExample label={t("admin.designSystem.sections.states")}>
        <SegmentedControl
          label={t("admin.designSystem.demo.modeLabel")}
          defaultValue="a"
          disabled
          options={[
            { value: "a", label: t("admin.designSystem.demo.optionA") },
            { value: "b", label: t("admin.designSystem.demo.optionB") },
          ]}
        />
      </GalleryExample>
    </div>
  );
}
