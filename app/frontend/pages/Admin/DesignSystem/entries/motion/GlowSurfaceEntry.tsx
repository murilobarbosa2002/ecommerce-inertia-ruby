import { useTranslation } from "react-i18next";

import GlowSurface from "@/components/motion/GlowSurface";
import Card from "@/components/shared/card/Card";

export default function GlowSurfaceEntry() {
  const { t } = useTranslation();

  return (
    <GlowSurface className="max-w-sm rounded-card">
      <Card className="space-y-1 p-6">
        <h4 className="text-sm font-semibold text-fg">
          {t("admin.designSystem.demo.cardTitle")}
        </h4>
        <p className="text-sm text-fg-muted">
          {t("admin.designSystem.demo.glowHint")}
        </p>
      </Card>
    </GlowSurface>
  );
}
