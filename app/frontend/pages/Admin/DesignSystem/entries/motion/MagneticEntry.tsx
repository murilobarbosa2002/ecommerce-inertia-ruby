import { useTranslation } from "react-i18next";

import Magnetic from "@/components/motion/Magnetic";
import Button from "@/components/shared/button/Button";

export default function MagneticEntry() {
  const { t } = useTranslation();

  return (
    <div className="p-4">
      <Magnetic>
        <Button>{t("admin.designSystem.demo.save")}</Button>
      </Magnetic>
    </div>
  );
}
