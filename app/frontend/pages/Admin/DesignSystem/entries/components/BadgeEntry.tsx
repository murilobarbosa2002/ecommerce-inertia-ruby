import { Check } from "lucide-react";
import { useTranslation } from "react-i18next";

import Badge from "@/components/shared/badge/Badge";

import GalleryExample from "../../components/GalleryExample";
import GalleryVariant from "../../components/GalleryVariant";

const tones = [
  "neutral",
  "brand",
  "success",
  "warning",
  "danger",
  "info",
] as const;
const sizes = ["sm", "md"] as const;

export default function BadgeEntry() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <GalleryExample label={t("admin.designSystem.sections.variants")}>
        {tones.map((tone) => (
          <GalleryVariant key={tone} name={tone}>
            <Badge tone={tone}>{t("admin.designSystem.demo.sample")}</Badge>
          </GalleryVariant>
        ))}
      </GalleryExample>

      <GalleryExample label={t("admin.designSystem.sections.states")}>
        <GalleryVariant name="dot">
          <Badge tone="success">{t("admin.designSystem.demo.sample")}</Badge>
        </GalleryVariant>
        <GalleryVariant name="icon">
          <Badge
            tone="success"
            icon={<Check className="size-3" aria-hidden="true" />}
          >
            {t("admin.designSystem.demo.sample")}
          </Badge>
        </GalleryVariant>
        <GalleryVariant name="dot={false}">
          <Badge tone="neutral" dot={false}>
            {t("admin.designSystem.demo.sample")}
          </Badge>
        </GalleryVariant>
      </GalleryExample>

      <GalleryExample label={t("admin.designSystem.sections.sizes")}>
        {sizes.map((size) => (
          <GalleryVariant key={size} name={size}>
            <Badge size={size}>{t("admin.designSystem.demo.sample")}</Badge>
          </GalleryVariant>
        ))}
      </GalleryExample>
    </div>
  );
}
