import { useId } from "react";
import { useTranslation } from "react-i18next";

import FilterChip from "@/components/admin/filter-chip/FilterChip";
import Button from "@/components/shared/button/Button";
import Checkbox from "@/components/shared/checkbox/Checkbox";
import DateRangePicker from "@/components/shared/date-range-picker/DateRangePicker";
import Label from "@/components/shared/label/Label";
import Popover from "@/components/shared/popover/Popover";
import {
  activePeriodPreset,
  periodRange,
  type PeriodPreset,
} from "@/lib/activity/periodPreset";

import { type ActivityFilterProps } from "./ActivityFilter.types";

const PRESETS: PeriodPreset[] = ["today", "yesterday"];

export default function ActivityFilter({
  value,
  activeCount,
  eventTypeOptions,
  onEventTypesChange,
  onRangeChange,
  onClear,
  now = new Date(),
}: ActivityFilterProps) {
  const { t } = useTranslation();
  const groupId = useId();
  const activePreset = activePeriodPreset(value, now);

  const toggleType = (eventType: string, checked: boolean) => {
    onEventTypesChange(
      checked
        ? [...value.eventTypes, eventType]
        : value.eventTypes.filter((current) => current !== eventType),
    );
  };

  const togglePreset = (preset: PeriodPreset) => {
    onRangeChange(
      activePreset === preset
        ? { from: "", to: "", fromTime: "", toTime: "" }
        : { ...periodRange(preset, now), fromTime: "", toTime: "" },
    );
  };

  return (
    <Popover
      drawerOnMobile
      title={t("admin.auditEvents.filters.trigger")}
      trigger={
        <FilterChip
          label={t("admin.auditEvents.filters.trigger")}
          count={activeCount}
        />
      }
    >
      <div className="space-y-5">
        <section aria-labelledby={`${groupId}-period`}>
          <h3
            id={`${groupId}-period`}
            className="mb-2 font-mono text-xs font-medium tracking-wide text-fg-subtle uppercase"
          >
            {t("admin.dashboard.show.activity.filters.period")}
          </h3>
          <div className="flex gap-2">
            {PRESETS.map((preset) => (
              <Button
                key={preset}
                type="button"
                intent="outline"
                size="sm"
                aria-pressed={activePreset === preset}
                className="aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-accent-text"
                onClick={() => {
                  togglePreset(preset);
                }}
              >
                {t(`admin.dashboard.show.activity.filters.${preset}`)}
              </Button>
            ))}
          </div>
        </section>

        <section aria-labelledby={`${groupId}-types`}>
          <h3
            id={`${groupId}-types`}
            className="mb-2 font-mono text-xs font-medium tracking-wide text-fg-subtle uppercase"
          >
            {t("admin.auditEvents.filters.eventTypesLabel")}
          </h3>
          <div role="group" aria-labelledby={`${groupId}-types`}>
            {eventTypeOptions.map((option) => {
              const id = `${groupId}-${option.value}`;

              return (
                <div
                  key={option.value}
                  className="flex h-8 items-center gap-2.5 rounded-control px-2 hover:bg-surface-muted"
                >
                  <Checkbox
                    id={id}
                    checked={value.eventTypes.includes(option.value)}
                    onCheckedChange={(checked) => {
                      toggleType(option.value, checked === true);
                    }}
                  />
                  <Label
                    htmlFor={id}
                    className="mb-0 flex-1 cursor-pointer text-sm text-fg"
                  >
                    {option.label}
                  </Label>
                </div>
              );
            })}
          </div>
        </section>

        <section aria-labelledby={`${groupId}-custom`}>
          <h3
            id={`${groupId}-custom`}
            className="mb-2 font-mono text-xs font-medium tracking-wide text-fg-subtle uppercase"
          >
            {t("admin.dashboard.show.activity.filters.customRange")}
          </h3>
          <DateRangePicker
            from={value.from}
            to={value.to}
            fromTime={value.fromTime}
            toTime={value.toTime}
            onChange={onRangeChange}
          />
        </section>

        <Button
          type="button"
          intent="ghost"
          size="sm"
          fullWidth
          disabled={activeCount === 0}
          onClick={onClear}
        >
          {t("admin.auditEvents.filters.clear")}
        </Button>
      </div>
    </Popover>
  );
}
