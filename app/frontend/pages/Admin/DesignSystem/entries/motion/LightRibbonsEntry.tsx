import { useTranslation } from "react-i18next";

import LightRibbons from "@/components/motion/LightRibbons";
import Card from "@/components/shared/card/Card";

export default function LightRibbonsEntry() {
  const { t } = useTranslation();

  return (
    <Card className="relative h-32 overflow-hidden p-6">
      <LightRibbons />
      <div className="relative space-y-1">
        <h4 className="text-sm font-semibold text-fg">
          {t("admin.designSystem.demo.cardTitle")}
        </h4>
        <p className="max-w-xs text-sm text-fg-muted">
          {t("admin.designSystem.demo.ribbonsHint")}
        </p>
      </div>
    </Card>
  );
}
