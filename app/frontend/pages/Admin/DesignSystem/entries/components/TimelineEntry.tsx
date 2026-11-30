import { Lock, LogIn, ShieldAlert } from "lucide-react";
import { useTranslation } from "react-i18next";

import Timeline from "@/components/admin/timeline/Timeline";
import Badge from "@/components/shared/badge/Badge";

const at = (daysAgo: number, hour: number, minute: number) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
};

export default function TimelineEntry() {
  const { t } = useTranslation();

  return (
    <Timeline
      headingLevel={4}
      emptyTitle={t("admin.designSystem.demo.emptyTitle")}
      emptyDescription={t("admin.designSystem.demo.emptyDescription")}
      items={[
        {
          id: 1,
          icon: LogIn,
          tone: "bg-success-soft text-success-text",
          content: t("admin.designSystem.demo.timelineLogin"),
          badge: (
            <Badge tone="success" className="font-mono">
              login_succeeded
            </Badge>
          ),
          happenedAt: at(0, 9, 30),
        },
        {
          id: 2,
          icon: ShieldAlert,
          tone: "bg-danger-soft text-danger-text",
          content: t("admin.designSystem.demo.timelineFailed"),
          badge: (
            <Badge tone="danger" className="font-mono">
              login_failed
            </Badge>
          ),
          happenedAt: at(1, 22, 5),
        },
        {
          id: 3,
          icon: Lock,
          tone: "bg-danger-soft text-danger-text",
          content: t("admin.designSystem.demo.timelineLocked"),
          badge: (
            <Badge tone="danger" className="font-mono">
              account_locked
            </Badge>
          ),
          happenedAt: at(1, 22, 6),
        },
        {
          id: 4,
          icon: LogIn,
          tone: "bg-success-soft text-success-text",
          content: t("admin.designSystem.demo.timelineLogin"),
          badge: (
            <Badge tone="success" className="font-mono">
              login_succeeded
            </Badge>
          ),
          happenedAt: at(6, 14, 0),
        },
      ]}
    />
  );
}
