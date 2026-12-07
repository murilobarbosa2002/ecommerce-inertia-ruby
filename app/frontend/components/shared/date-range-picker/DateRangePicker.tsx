import { format, parseISO } from "date-fns";
import { ptBR } from "react-day-picker/locale";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { useTranslation } from "react-i18next";

import Label from "@/components/shared/label/Label";
import TimeInput from "@/components/shared/time-input/TimeInput";

import { dayPickerClassNames } from "./DateRangePicker.classNames";
import { type DateRangePickerProps } from "./DateRangePicker.types";

function toDate(value: string): Date | undefined {
  return value ? parseISO(value) : undefined;
}

export default function DateRangePicker({
  from,
  to,
  fromTime,
  toTime,
  onChange,
}: DateRangePickerProps) {
  const { t } = useTranslation();

  return (
    <div>
      <DayPicker
        mode="range"
        locale={ptBR}
        selected={{ from: toDate(from), to: toDate(to) }}
        onSelect={(range) => {
          onChange({
            from: range?.from ? format(range.from, "yyyy-MM-dd") : "",
            to: range?.to ? format(range.to, "yyyy-MM-dd") : "",
            fromTime,
            toTime,
          });
        }}
        classNames={dayPickerClassNames}
      />

      <div className="mt-2 grid grid-cols-2 gap-3 border-t border-line pt-3">
        <div>
          <Label htmlFor="activity-from-time" className="text-xs">
            {t("admin.auditEvents.filters.fromTimeLabel")}
          </Label>
          <TimeInput
            id="activity-from-time"
            value={fromTime}
            onChange={(nextFromTime) => {
              onChange({ from, to, fromTime: nextFromTime, toTime });
            }}
          />
        </div>
        <div>
          <Label htmlFor="activity-to-time" className="text-xs">
            {t("admin.auditEvents.filters.toTimeLabel")}
          </Label>
          <TimeInput
            id="activity-to-time"
            value={toTime}
            onChange={(nextToTime) => {
              onChange({ from, to, fromTime, toTime: nextToTime });
            }}
          />
        </div>
      </div>
    </div>
  );
}
