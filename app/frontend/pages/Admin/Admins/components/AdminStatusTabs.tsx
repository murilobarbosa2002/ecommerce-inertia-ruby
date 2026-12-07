import { useTranslation } from "react-i18next";

import { Tabs, TabsList, TabsTrigger } from "@/components/shared/tabs/Tabs";

import { type AdminCounts, type AdminStatus } from "../Index.types";

const STATUS_COUNT_KEY: Record<AdminStatus, keyof AdminCounts> = {
  all: "all",
  active: "active",
  blocked: "blocked",
  no_two_factor: "no_two_factor",
  draft: "drafts",
};

const STATUSES: AdminStatus[] = [
  "all",
  "active",
  "blocked",
  "no_two_factor",
  "draft",
];

export default function AdminStatusTabs({
  value,
  counts,
  onChange,
}: {
  value: AdminStatus;
  counts: AdminCounts;
  onChange: (next: AdminStatus) => void;
}) {
  const { t } = useTranslation();

  return (
    <Tabs
      value={value}
      onValueChange={(next) => {
        onChange(next as AdminStatus);
      }}
    >
      <TabsList aria-label={t("admin.admins.index.tabsLabel")}>
        {STATUSES.map((status) => (
          <TabsTrigger
            key={status}
            value={status}
            count={counts[STATUS_COUNT_KEY[status]]}
          >
            {t(`admin.admins.index.tabs.${status}`)}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
