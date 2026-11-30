import { useState } from "react";
import { useTranslation } from "react-i18next";

import Label from "@/components/shared/label/Label";
import Switch from "@/components/shared/switch/Switch";

import GalleryExample from "../../components/GalleryExample";

const states = [
  { id: "unchecked", props: {} },
  { id: "checked", props: { defaultChecked: true } },
  { id: "disabled", props: { disabled: true } },
  { id: "disabledChecked", props: { disabled: true, defaultChecked: true } },
] as const;

export default function SwitchEntry() {
  const { t } = useTranslation();
  const [on, setOn] = useState(false);

  return (
    <div className="space-y-6">
      <GalleryExample label={t("admin.designSystem.sections.states")}>
        {states.map(({ id, props }) => (
          <div key={id} className="flex items-center gap-2">
            <Switch id={`gallery-switch-${id}`} {...props} />
            <Label htmlFor={`gallery-switch-${id}`} className="mb-0">
              {t(`admin.designSystem.switchStates.${id}`)}
            </Label>
          </div>
        ))}
      </GalleryExample>
      <GalleryExample label={t("admin.designSystem.sections.variants")}>
        <div className="flex items-center gap-2">
          <Switch
            id="gallery-switch-controlled"
            checked={on}
            onCheckedChange={setOn}
          />
          <Label htmlFor="gallery-switch-controlled" className="mb-0">
            {on
              ? t("admin.designSystem.switchStates.checked")
              : t("admin.designSystem.switchStates.unchecked")}
          </Label>
        </div>
      </GalleryExample>
    </div>
  );
}
