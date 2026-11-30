import { Layers } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function BootScreenEntry() {
  const { t } = useTranslation();

  return (
    <div className="boot-preview">
      <div className="boot-core">
        <div className="boot-ring" aria-hidden="true" />
        <div className="boot-logo" aria-hidden="true">
          <Layers size={24} />
        </div>
      </div>
      <p className="boot-label">{t("admin.designSystem.demo.bootLabel")}</p>
      <div className="boot-bar" aria-hidden="true">
        <i />
      </div>
    </div>
  );
}
