import { useTranslation } from "react-i18next";

import Spinner from "@/components/shared/spinner/Spinner";

import GalleryExample from "../../components/GalleryExample";
import GalleryVariant from "../../components/GalleryVariant";

const sizes = ["sm", "md", "lg"] as const;

export default function SpinnerEntry() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <GalleryExample label={t("admin.designSystem.sections.sizes")}>
        {sizes.map((size) => (
          <GalleryVariant key={size} name={size}>
            <Spinner size={size} className="text-accent" />
          </GalleryVariant>
        ))}
      </GalleryExample>
      <GalleryExample label={t("admin.designSystem.sections.variants")}>
        <div className="flex items-center gap-2 text-sm text-fg-muted">
          <Spinner size="sm" label={t("admin.designSystem.demo.saving")} />
          <span aria-hidden="true">{t("admin.designSystem.demo.saving")}</span>
        </div>
      </GalleryExample>
    </div>
  );
}
