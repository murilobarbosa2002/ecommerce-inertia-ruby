import { format, subDays, subMonths } from "date-fns";

export type PeriodPreset = "today" | "yesterday" | "week" | "month";

export interface PeriodRange {
  from: string;
  to: string;
}

const DAY = "yyyy-MM-dd";

export function presetRange(preset: PeriodPreset, now: Date): PeriodRange {
  const today = format(now, DAY);

  switch (preset) {
    case "today":
      return { from: today, to: today };
    case "yesterday": {
      const yesterday = format(subDays(now, 1), DAY);
      return { from: yesterday, to: yesterday };
    }
    case "week":
      return { from: format(subDays(now, 6), DAY), to: today };
    case "month":
      return { from: format(subMonths(now, 1), DAY), to: today };
  }
}
