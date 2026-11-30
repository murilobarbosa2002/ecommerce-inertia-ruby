import { useTranslation } from "react-i18next";

import FieldError from "@/components/shared/field-error/FieldError";
import Input from "@/components/shared/input/Input";
import Label from "@/components/shared/label/Label";

import GalleryExample from "../../components/GalleryExample";

export default function FieldEntry() {
  const { t } = useTranslation();

  return (
    <GalleryExample label={t("admin.designSystem.sections.states")}>
      <div className="w-64">
        <Label htmlFor="gallery-field-default">
          {t("admin.designSystem.states.default")}
        </Label>
        <Input id="gallery-field-default" />
      </div>
      <div className="w-64">
        <Label htmlFor="gallery-field-disabled">
          {t("admin.designSystem.states.disabled")}
        </Label>
        <Input id="gallery-field-disabled" disabled />
      </div>
      <div className="w-64">
        <Label htmlFor="gallery-field-invalid">
          {t("admin.designSystem.states.invalid")}
        </Label>
        <Input
          id="gallery-field-invalid"
          invalid
          aria-invalid
          aria-describedby="gallery-field-invalid-error"
        />
        <FieldError id="gallery-field-invalid-error">
          {t("admin.designSystem.demo.emailRequired")}
        </FieldError>
      </div>
    </GalleryExample>
  );
}
