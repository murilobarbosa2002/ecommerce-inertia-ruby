import { useTranslation } from "react-i18next";

import Sparkline, { type SparklineTone } from "@/components/motion/Sparkline";

import GalleryExample from "../../components/GalleryExample";
import GalleryVariant from "../../components/GalleryVariant";

const SERIES: { tone: SparklineTone; values: number[] }[] = [
  { tone: "accent", values: [6, 8, 10, 14, 18, 24, 30] },
  { tone: "success", values: [26, 20, 14, 8, 4] },
  { tone: "danger", values: [8, 12, 10, 20, 16, 28] },
  { tone: "muted", values: [4, 4, 4, 4] },
];

export default function SparklineEntry() {
  const { t } = useTranslation();

  return (
    <GalleryExample label={t("admin.designSystem.sections.variants")}>
      {SERIES.map(({ tone, values }) => (
        <GalleryVariant key={tone} name={tone}>
          <div className="w-44">
            <Sparkline
              values={values}
              tone={tone}
              label={t("admin.designSystem.demo.sparklineLabel")}
            />
          </div>
        </GalleryVariant>
      ))}
    </GalleryExample>
  );
}
