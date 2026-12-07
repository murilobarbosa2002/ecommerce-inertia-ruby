import { format, subDays } from "date-fns";

export type PeriodPreset = "today" | "yesterday";

export interface PeriodRange {
  from: string;
  to: string;
}

export function periodRange(preset: PeriodPreset, now: Date): PeriodRange {
  const day = format(preset === "today" ? now : subDays(now, 1), "yyyy-MM-dd");

  return { from: day, to: day };
}

export function activePeriodPreset(
  value: PeriodRange & { fromTime: string; toTime: string },
  now: Date,
): PeriodPreset | null {
  if (value.fromTime || value.toTime) return null;

  for (const preset of ["today", "yesterday"] as const) {
    const range = periodRange(preset, now);
    if (range.from === value.from && range.to === value.to) return preset;
  }

  return null;
}
