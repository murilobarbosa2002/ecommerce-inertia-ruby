import { Inbox } from "lucide-react";
import { useTranslation } from "react-i18next";

import EmptyState from "@/components/shared/empty-state/EmptyState";

export default function EmptyStateEntry() {
  const { t } = useTranslation();

  return (
    <EmptyState
      icon={Inbox}
      title={t("admin.designSystem.demo.emptyTitle")}
      description={t("admin.designSystem.demo.emptyDescription")}
      titleAs="h4"
    />
  );
}
