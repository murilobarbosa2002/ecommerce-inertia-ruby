import { useTranslation } from "react-i18next";

import Separator from "@/components/shared/separator/Separator";

export default function SeparatorEntry() {
  const { t } = useTranslation();

  return (
    <div className="max-w-sm space-y-3 text-sm text-fg">
      <p>{t("admin.designSystem.demo.separatorAbove")}</p>
      <Separator />
      <p>{t("admin.designSystem.demo.separatorBelow")}</p>
    </div>
  );
}
