import { useTranslation } from "react-i18next";

import Button from "@/components/shared/button/Button";
import Tooltip from "@/components/shared/tooltip/Tooltip";

import GalleryExample from "../../components/GalleryExample";
import GalleryVariant from "../../components/GalleryVariant";

const sides = ["top", "right", "bottom", "left"] as const;

export default function TooltipEntry() {
  const { t } = useTranslation();

  return (
    <GalleryExample label={t("admin.designSystem.sections.variants")}>
      {sides.map((side) => (
        <GalleryVariant key={side} name={side}>
          <Tooltip
            content={t("admin.designSystem.demo.tooltipText")}
            side={side}
          >
            <Button intent="secondary">
              {t("admin.designSystem.demo.hover")}
            </Button>
          </Tooltip>
        </GalleryVariant>
      ))}
    </GalleryExample>
  );
}
