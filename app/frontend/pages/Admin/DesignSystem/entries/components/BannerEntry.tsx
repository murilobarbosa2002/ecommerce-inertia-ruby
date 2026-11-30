import { useTranslation } from "react-i18next";

import Banner from "@/components/shared/banner/Banner";

export default function BannerEntry() {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <Banner tone="notice">
        {t("admin.designSystem.demo.noticeMessage")}
      </Banner>
      <Banner tone="alert">{t("admin.designSystem.demo.alertMessage")}</Banner>
    </div>
  );
}
