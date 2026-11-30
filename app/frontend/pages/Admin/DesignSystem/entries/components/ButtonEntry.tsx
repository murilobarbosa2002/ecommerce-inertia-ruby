import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

import Button from "@/components/shared/button/Button";

import GalleryExample from "../../components/GalleryExample";
import GalleryVariant from "../../components/GalleryVariant";

const intents = ["primary", "secondary", "outline", "danger", "ghost"] as const;
const sizes = ["sm", "md", "lg"] as const;

export default function ButtonEntry() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <GalleryExample label={t("admin.designSystem.sections.variants")}>
        {intents.map((intent) => (
          <GalleryVariant key={intent} name={intent}>
            <Button intent={intent}>{t("admin.designSystem.demo.save")}</Button>
          </GalleryVariant>
        ))}
      </GalleryExample>

      <GalleryExample label={t("admin.designSystem.sections.sizes")}>
        {sizes.map((size) => (
          <GalleryVariant key={size} name={size}>
            <Button size={size}>{t("admin.designSystem.demo.save")}</Button>
          </GalleryVariant>
        ))}
        <GalleryVariant name="icon">
          <Button size="icon" aria-label={t("admin.designSystem.demo.add")}>
            <Plus aria-hidden="true" className="size-4" />
          </Button>
        </GalleryVariant>
      </GalleryExample>

      <GalleryExample label={t("admin.designSystem.sections.states")}>
        <GalleryVariant name={t("admin.designSystem.states.disabled")}>
          <Button disabled>{t("admin.designSystem.demo.save")}</Button>
        </GalleryVariant>
        <GalleryVariant name={t("admin.designSystem.states.loading")}>
          <Button loading>{t("admin.designSystem.demo.saving")}</Button>
        </GalleryVariant>
      </GalleryExample>
    </div>
  );
}
