import { Lock, ShieldOff, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

import StatCard from "@/components/admin/stat-card/StatCard";

export default function StatCardEntry() {
  const { t } = useTranslation();

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <StatCard
        icon={Users}
        label={t("admin.designSystem.demo.statLabel")}
        value={128}
        delta={{
          label: t("admin.designSystem.demo.statDelta"),
          tone: "positive",
        }}
        trend={{
          values: [6, 8, 10, 14, 18, 24, 30],
          label: t("admin.designSystem.demo.sparklineLabel"),
        }}
      />
      <StatCard
        icon={ShieldOff}
        label={t("admin.designSystem.demo.statLabel")}
        value={0}
      />
      <StatCard
        icon={Lock}
        label={t("admin.designSystem.demo.statLabel")}
        value={null}
        emptyLabel={t("admin.designSystem.demo.statEmpty")}
      />
      <StatCard
        icon={Users}
        label={t("admin.designSystem.demo.statLabel")}
        value={7}
        loading
      />
      <StatCard
        icon={Users}
        label={t("admin.designSystem.demo.statLabel")}
        value={7}
        error={t("admin.designSystem.demo.statError")}
      />
    </div>
  );
}
