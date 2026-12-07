import { type ParseKeys } from "i18next";
import { useTranslation } from "react-i18next";

import Pagination from "@/components/admin/pagination/Pagination";
import Timeline from "@/components/admin/timeline/Timeline";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/shared/button/Button";
import {
  getAuditEventIcon,
  getAuditEventTone,
} from "@/lib/audit-events/auditEventTypes";
import getAuditEventDescription from "@/lib/audit-events/getAuditEventDescription";

import { FILTERABLE_EVENT_TYPES } from "./ActivityFeed.constants";
import { type ActivityFeedProps } from "./ActivityFeed.types";
import ActivityFilter from "./activity-filter/ActivityFilter";
import useActivityFeed from "./useActivityFeed";

export default function ActivityFeed({ activity }: ActivityFeedProps) {
  const { t } = useTranslation();
  const feed = useActivityFeed();
  const filtered = feed.activeFilterCount > 0;

  const eventTypeOptions = FILTERABLE_EVENT_TYPES.map((eventType) => ({
    value: eventType,
    label: t(`admin.auditEvents.types.${eventType}` as ParseKeys),
  }));

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-fg">
          {t("admin.dashboard.show.activity.title")}
        </h2>

        <ActivityFilter
          value={feed.filters}
          activeCount={feed.activeFilterCount}
          eventTypeOptions={eventTypeOptions}
          onEventTypesChange={feed.changeEventTypes}
          onRangeChange={feed.changeRange}
          onClear={feed.clearFilters}
        />
      </div>

      <Reveal
        key={activity.events.map((event) => event.id).join(",")}
        direction="up"
        duration={0.3}
      >
        <Timeline
          items={activity.events.map((event) => ({
            id: event.id,
            icon: getAuditEventIcon(event.event_type),
            tone: getAuditEventTone(event.event_type),
            content: getAuditEventDescription(event, t),
            happenedAt: event.happened_at,
          }))}
          emptyTitle={
            filtered
              ? t("admin.dashboard.show.activity.filteredEmptyTitle")
              : t("admin.dashboard.show.activity.emptyTitle")
          }
          emptyDescription={
            filtered
              ? t("admin.dashboard.show.activity.filteredEmptyDescription")
              : t("admin.dashboard.show.activity.emptyDescription")
          }
          emptyAction={
            filtered ? (
              <Button
                type="button"
                intent="outline"
                size="sm"
                onClick={feed.clearFilters}
              >
                {t("admin.auditEvents.filters.clear")}
              </Button>
            ) : undefined
          }
        />
      </Reveal>

      <Pagination
        page={activity.page}
        totalPages={activity.total_pages}
        disabled={feed.isLoading}
        onPrevious={() => {
          feed.goToPage(activity.page - 1);
        }}
        onNext={() => {
          feed.goToPage(activity.page + 1);
        }}
      />
    </div>
  );
}
