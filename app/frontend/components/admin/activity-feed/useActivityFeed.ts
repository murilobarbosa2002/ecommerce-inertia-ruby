import { router } from "@inertiajs/react";
import { useState } from "react";

import { localTimestamp } from "@/lib/activity/localTimestamp";
import { presetRange } from "@/lib/activity/periodPreset";

import { type ActivityFilterValue } from "./activity-filter/ActivityFilter.types";

const NO_FILTERS: ActivityFilterValue = {
  period: null,
  from: "",
  to: "",
  eventTypes: [],
};

export default function useActivityFeed() {
  const [filters, setFilters] = useState<ActivityFilterValue>(NO_FILTERS);

  const changeFilters = (next: ActivityFilterValue, page = 1) => {
    const range = next.period
      ? presetRange(next.period, new Date())
      : { from: next.from, to: next.to };

    setFilters(next);
    router.reload({
      only: ["activity"],
      data: {
        activity_page: page,
        activity_event_types:
          next.eventTypes.length > 0 ? next.eventTypes.join(",") : undefined,
        activity_from: localTimestamp(range.from, "", "00:00"),
        activity_to: localTimestamp(range.to, "", "23:59"),
      },
    });
  };

  return {
    filters,
    activeCount:
      (filters.period || filters.from || filters.to ? 1 : 0) +
      filters.eventTypes.length,
    changeFilters,
    goToPage: (page: number) => {
      changeFilters(filters, page);
    },
    clearFilters: () => {
      changeFilters(NO_FILTERS);
    },
  };
}
