import { type PeriodPreset } from "@/lib/activity/periodPreset";

export interface ActivityFilterValue {
  period: PeriodPreset | null;
  // yyyy-MM-dd, "" quando não escolhido: o período personalizado.
  from: string;
  to: string;
  eventTypes: string[];
}

export interface ActivityFilterProps {
  value: ActivityFilterValue;
  eventTypeOptions: { value: string; label: string }[];
  onChange: (value: ActivityFilterValue) => void;
}
