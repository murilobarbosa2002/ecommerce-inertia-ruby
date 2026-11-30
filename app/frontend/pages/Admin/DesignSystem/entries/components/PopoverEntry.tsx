import { useTranslation } from "react-i18next";

import Button from "@/components/shared/button/Button";
import Popover from "@/components/shared/popover/Popover";

export default function PopoverEntry() {
  const { t } = useTranslation();

  return (
    <Popover
      trigger={
        <Button intent="secondary">{t("admin.designSystem.demo.open")}</Button>
      }
    >
      <p className="text-sm text-fg-muted">
        {t("admin.designSystem.demo.popoverBody")}
      </p>
    </Popover>
  );
}
