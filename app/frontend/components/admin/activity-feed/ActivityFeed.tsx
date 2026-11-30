import { useState } from "react";
import { router } from "@inertiajs/react";
import { type ParseKeys } from "i18next";
import { Filter } from "lucide-react";
import { useTranslation } from "react-i18next";

import Pagination from "@/components/admin/pagination/Pagination";
import Timeline from "@/components/admin/timeline/Timeline";
import Reveal from "@/components/motion/Reveal";
import Badge from "@/components/shared/badge/Badge";
import Button from "@/components/shared/button/Button";
import DateRangePicker from "@/components/shared/date-range-picker/DateRangePicker";
import MultiSelect from "@/components/shared/multi-select/MultiSelect";
import Popover from "@/components/shared/popover/Popover";
import {
  getAuditEventIcon,
  getAuditEventTone,
} from "@/lib/audit-events/auditEventTypes";
import getAuditEventDescription from "@/lib/audit-events/getAuditEventDescription";

import { type ActivityFeedProps } from "./ActivityFeed.types";

const FILTERABLE_EVENT_TYPES = [
  "account_locked",
  "account_unlocked",
  "store_settings_updated",
];

function toTimestamp(date: string, time: string, fallbackTime: string): string {
  if (!date) return "";
  return `${date}T${time || fallbackTime}`;
}

export default function ActivityFeed({ activity }: ActivityFeedProps) {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const [eventTypes, setEventTypes] = useState<string[]>(
    FILTERABLE_EVENT_TYPES,
  );
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [fromTime, setFromTime] = useState("");
  const [toTime, setToTime] = useState("");

  const activeFilterCount =
    (eventTypes.length < FILTERABLE_EVENT_TYPES.length ? 1 : 0) +
    (from ? 1 : 0) +
    (to ? 1 : 0);

  const eventTypeOptions = FILTERABLE_EVENT_TYPES.map((eventType) => ({
    value: eventType,
    label: t(`admin.auditEvents.types.${eventType}` as ParseKeys),
  }));

  const reload = (overrides: {
    page?: number;
    eventTypes?: string[];
    from?: string;
    to?: string;
    fromTime?: string;
    toTime?: string;
  }) => {
    const nextEventTypes = overrides.eventTypes ?? eventTypes;
    const nextFrom = overrides.from ?? from;
    const nextTo = overrides.to ?? to;
    const nextFromTime = overrides.fromTime ?? fromTime;
    const nextToTime = overrides.toTime ?? toTime;

    setIsLoading(true);
    router.reload({
      only: ["activity"],
      data: {
        activity_page: overrides.page ?? 1,
        activity_event_types: nextEventTypes.join(","),
        activity_from: toTimestamp(nextFrom, nextFromTime, "00:00"),
        activity_to: toTimestamp(nextTo, nextToTime, "23:59"),
      },
      onFinish: () => {
        setIsLoading(false);
      },
    });
  };

  const changeEventTypes = (next: string[]) => {
    setEventTypes(next);
    reload({ page: 1, eventTypes: next });
  };

  const clearFilters = () => {
    setEventTypes(FILTERABLE_EVENT_TYPES);
    setFrom("");
    setTo("");
    setFromTime("");
    setToTime("");
    reload({
      page: 1,
      eventTypes: FILTERABLE_EVENT_TYPES,
      from: "",
      to: "",
      fromTime: "",
      toTime: "",
    });
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-fg">
          {t("admin.dashboard.show.activity.title")}
        </h2>

        <Popover
          drawerOnMobile
          title={t("admin.auditEvents.filters.trigger")}
          trigger={
            <Button type="button" intent="outline" size="sm">
              <Filter className="size-4" aria-hidden="true" />
              {t("admin.auditEvents.filters.trigger")}
              {activeFilterCount > 0 && (
                <Badge tone="brand" size="sm">
                  {activeFilterCount}
                </Badge>
              )}
            </Button>
          }
        >
          <div className="space-y-4">
            <div>
              <MultiSelect
                id="activity-type-search"
                label={t("admin.auditEvents.filters.eventTypesLabel")}
                options={eventTypeOptions}
                selected={eventTypes}
                onChange={changeEventTypes}
                searchPlaceholder={t(
                  "admin.auditEvents.filters.searchPlaceholder",
                )}
                summary={(selectedOptions) => {
                  if (selectedOptions.length === eventTypeOptions.length) {
                    return t("admin.auditEvents.filters.allTypes");
                  }
                  if (selectedOptions.length === 0) {
                    return t("admin.auditEvents.filters.noneSelected");
                  }
                  return t("admin.auditEvents.filters.selectedCount", {
                    count: selectedOptions.length,
                  });
                }}
              />
            </div>

            <DateRangePicker
              from={from}
              to={to}
              fromTime={fromTime}
              toTime={toTime}
              onChange={(next) => {
                setFrom(next.from);
                setTo(next.to);
                setFromTime(next.fromTime);
                setToTime(next.toTime);
                reload({
                  page: 1,
                  from: next.from,
                  to: next.to,
                  fromTime: next.fromTime,
                  toTime: next.toTime,
                });
              }}
            />

            <Button
              type="button"
              intent="ghost"
              size="sm"
              fullWidth
              onClick={clearFilters}
            >
              {t("admin.auditEvents.filters.clear")}
            </Button>
          </div>
        </Popover>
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
          emptyTitle={t("admin.dashboard.show.activity.emptyTitle")}
          emptyDescription={t("admin.dashboard.show.activity.emptyDescription")}
        />
      </Reveal>

      <Pagination
        page={activity.page}
        totalPages={activity.total_pages}
        disabled={isLoading}
        onPrevious={() => {
          reload({ page: activity.page - 1 });
        }}
        onNext={() => {
          reload({ page: activity.page + 1 });
        }}
      />
    </div>
  );
}
