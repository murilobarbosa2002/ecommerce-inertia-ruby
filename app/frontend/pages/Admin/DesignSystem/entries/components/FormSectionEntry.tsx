import { useTranslation } from "react-i18next";

import FormSection from "@/components/admin/form-section/FormSection";
import Input from "@/components/shared/input/Input";
import Label from "@/components/shared/label/Label";

export default function FormSectionEntry() {
  const { t } = useTranslation();

  return (
    <div className="space-y-3">
      <FormSection
        title={t("admin.designSystem.demo.sectionIdentity")}
        description={t("admin.designSystem.demo.sectionIdentityHint")}
      >
        <div>
          <Label htmlFor="gallery-section-name">
            {t("admin.designSystem.demo.name")}
          </Label>
          <Input id="gallery-section-name" />
        </div>
        <div>
          <Label htmlFor="gallery-section-email">
            {t("admin.designSystem.demo.email")}
          </Label>
          <Input id="gallery-section-email" type="email" />
        </div>
      </FormSection>
      <FormSection title={t("admin.designSystem.demo.sectionAccess")}>
        <p className="text-sm text-fg-muted">
          {t("admin.designSystem.demo.sectionAccessBody")}
        </p>
      </FormSection>
    </div>
  );
}
