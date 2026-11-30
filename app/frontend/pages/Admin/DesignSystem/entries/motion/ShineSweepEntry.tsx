import { useTranslation } from "react-i18next";

import ShineSweep from "@/components/motion/ShineSweep";
import Button from "@/components/shared/button/Button";

export default function ShineSweepEntry() {
  const { t } = useTranslation();

  return (
    <ShineSweep className="rounded-control">
      <Button>{t("admin.designSystem.demo.save")}</Button>
    </ShineSweep>
  );
}
