import { useTranslation } from "react-i18next";

import Card from "@/components/shared/card/Card";

export default function CardEntry() {
  const { t } = useTranslation();

  return (
    <Card className="max-w-sm space-y-1 p-4">
      <h4 className="text-sm font-semibold text-fg">
        {t("admin.designSystem.demo.cardTitle")}
      </h4>
      <p className="text-sm text-fg-muted">
        {t("admin.designSystem.demo.cardBody")}
      </p>
    </Card>
  );
}
