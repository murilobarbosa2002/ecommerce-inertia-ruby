import { useTranslation } from "react-i18next";

import Link from "@/components/shared/link/Link";

export default function LinkEntry() {
  const { t } = useTranslation();

  return <Link href="#link">{t("admin.designSystem.demo.linkLabel")}</Link>;
}
