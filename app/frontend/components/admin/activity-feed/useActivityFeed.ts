import { router } from "@inertiajs/react";
import { useState } from "react";

import { localTimestamp } from "@/lib/activity/localTimestamp";
import { type PeriodRange } from "@/lib/activity/periodPreset";

import { FILTERABLE_EVENT_TYPES } from "./ActivityFeed.constants";

interface ActivityFilters {
  eventTypes: string[];
  from: string;
  to: string;
  fromTime: string;
  toTime: string;
}

const NO_FILTERS: ActivityFilters = {
  eventTypes: FILTERABLE_EVENT_TYPES,
  from: "",
  to: "",
  fromTime: "",
  toTime: "",
};

export default function useActivityFeed() {
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState<ActivityFilters>(NO_FILTERS);

  const activeFilterCount =
    (filters.eventTypes.length < FILTERABLE_EVENT_TYPES.length ? 1 : 0) +
    (filters.from || filters.to ? 1 : 0);

  const reload = (next: ActivityFilters, page = 1) => {
    setFilters(next);
    setIsLoading(true);
    router.reload({
      only: ["activity"],
      data: {
        activity_page: page,
        activity_event_types: next.eventTypes.join(","),
        activity_from: localTimestamp(next.from, next.fromTime, "00:00"),
        activity_to: localTimestamp(next.to, next.toTime, "23:59"),
      },
      onFinish: () => {
        setIsLoading(false);
      },
    });
  };

  return {
    filters,
    isLoading,
    activeFilterCount,
    goToPage: (page: number) => {
      reload(filters, page);
    },
    changeEventTypes: (eventTypes: string[]) => {
      reload({ ...filters, eventTypes });
    },
    changeRange: (
      range: PeriodRange & { fromTime: string; toTime: string },
    ) => {
      reload({ ...filters, ...range });
    },
    clearFilters: () => {
      reload(NO_FILTERS);
    },
  };
}
