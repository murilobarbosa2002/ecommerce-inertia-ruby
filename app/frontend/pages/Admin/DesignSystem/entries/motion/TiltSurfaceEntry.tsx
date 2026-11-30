import { useTranslation } from "react-i18next";

import TiltSurface from "@/components/motion/TiltSurface";
import Card from "@/components/shared/card/Card";

export default function TiltSurfaceEntry() {
  const { t } = useTranslation();

  return (
    <TiltSurface className="max-w-sm">
      <Card className="space-y-1 p-6">
        <h4 className="text-sm font-semibold text-fg">
          {t("admin.designSystem.demo.cardTitle")}
        </h4>
        <p className="text-sm text-fg-muted">
          {t("admin.designSystem.demo.tiltHint")}
        </p>
      </Card>
    </TiltSurface>
  );
}
