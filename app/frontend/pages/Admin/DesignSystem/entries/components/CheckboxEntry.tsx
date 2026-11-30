import { useTranslation } from "react-i18next";

import Checkbox from "@/components/shared/checkbox/Checkbox";
import Label from "@/components/shared/label/Label";

import GalleryExample from "../../components/GalleryExample";

const states = [
  { id: "unchecked", props: {} },
  { id: "checked", props: { defaultChecked: true } },
  { id: "disabled", props: { disabled: true } },
] as const;

export default function CheckboxEntry() {
  const { t } = useTranslation();

  return (
    <GalleryExample label={t("admin.designSystem.sections.states")}>
      {states.map(({ id, props }) => (
        <div key={id} className="flex items-center gap-2">
          <Checkbox id={`gallery-checkbox-${id}`} {...props} />
          <Label htmlFor={`gallery-checkbox-${id}`} className="mb-0">
            {t(`admin.designSystem.states.${id}`)}
          </Label>
        </div>
      ))}
    </GalleryExample>
  );
}
