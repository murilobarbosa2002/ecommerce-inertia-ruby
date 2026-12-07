import { type ParseKeys } from "i18next";
import { useTranslation } from "react-i18next";

import Pagination from "@/components/admin/pagination/Pagination";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/shared/button/Button";
import Card from "@/components/shared/card/Card";
import EmptyState from "@/components/shared/empty-state/EmptyState";
import {
  getAuditEventIcon,
  getAuditEventTone,
} from "@/lib/audit-events/auditEventTypes";
import getAuditEventDescription from "@/lib/audit-events/getAuditEventDescription";

import { FILTERABLE_EVENT_TYPES } from "./ActivityFeed.constants";
import { type ActivityFeedProps } from "./ActivityFeed.types";
import ActivityFilter from "./activity-filter/ActivityFilter";
import ActivityList from "./activity-list/ActivityList";
import useActivityFeed from "./useActivityFeed";

export default function ActivityFeed({ activity }: ActivityFeedProps) {
  const { t } = useTranslation();
  const feed = useActivityFeed();
  const filtered = feed.activeCount > 0;

  const eventTypeOptions = FILTERABLE_EVENT_TYPES.map((eventType) => ({
    value: eventType,
    label: t(`admin.auditEvents.types.${eventType}` as ParseKeys),
  }));

  return (
    <Card className="overflow-hidden p-0">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <h2 className="text-[13.5px] leading-[normal] font-medium text-fg">
          {t("admin.dashboard.show.activity.title")}
        </h2>

        <ActivityFilter
          value={feed.filters}
          eventTypeOptions={eventTypeOptions}
          onChange={feed.changeFilters}
        />
      </div>

      {activity.events.length === 0 ? (
        <div className="p-4">
          <EmptyState
            titleAs="h3"
            title={
              filtered
                ? t("admin.dashboard.show.activity.filteredEmptyTitle")
                : t("admin.dashboard.show.activity.emptyTitle")
            }
            description={
              filtered
                ? t("admin.dashboard.show.activity.filteredEmptyDescription")
                : t("admin.dashboard.show.activity.emptyDescription")
            }
          >
            {filtered ? (
              <Button
                type="button"
                intent="outline"
                size="sm"
                onClick={feed.clearFilters}
              >
                {t("admin.auditEvents.filters.clear")}
              </Button>
            ) : null}
          </EmptyState>
        </div>
      ) : (
        <Reveal
          key={activity.events.map((event) => event.id).join(",")}
          direction="up"
          duration={0.3}
        >
          <ActivityList
            items={activity.events.map((event) => ({
              id: event.id,
              icon: getAuditEventIcon(event.event_type),
              tone: getAuditEventTone(event.event_type),
              description: getAuditEventDescription(event, t),
              happenedAt: event.happened_at,
            }))}
          />
        </Reveal>
      )}

      <div className="px-4 pb-4 empty:hidden">
        <Pagination
          page={activity.page}
          totalPages={activity.total_pages}
          onPrevious={() => {
            feed.goToPage(activity.page - 1);
          }}
          onNext={() => {
            feed.goToPage(activity.page + 1);
          }}
        />
      </div>
    </Card>
  );
}
