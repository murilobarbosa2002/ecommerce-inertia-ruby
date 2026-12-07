import { Filter } from "lucide-react";
import { useId } from "react";
import { useTranslation } from "react-i18next";

import FilterChip from "@/components/admin/filter-chip/FilterChip";
import Button from "@/components/shared/button/Button";
import DateField from "@/components/shared/date-field/DateField";
import Label from "@/components/shared/label/Label";
import MultiSelect from "@/components/shared/multi-select/MultiSelect";
import Popover from "@/components/shared/popover/Popover";
import { type PeriodPreset } from "@/lib/activity/periodPreset";

import {
  type ActivityFilterProps,
  type ActivityFilterValue,
} from "./ActivityFilter.types";

const PRESETS: PeriodPreset[] = ["today", "yesterday", "week", "month"];
const NO_FILTERS: ActivityFilterValue = {
  period: null,
  from: "",
  to: "",
  eventTypes: [],
};
const GROUP_HEADING =
  "mb-2 font-mono text-[11px] font-medium tracking-[0.06em] text-fg-subtle uppercase";

export default function ActivityFilter({
  value,
  eventTypeOptions,
  onChange,
}: ActivityFilterProps) {
  const { t } = useTranslation();
  const idPrefix = useId();
  const count =
    (value.period || value.from || value.to ? 1 : 0) + value.eventTypes.length;

  return (
    <Popover
      drawerOnMobile
      title={t("admin.auditEvents.filters.trigger")}
      trigger={
        <FilterChip
          icon={Filter}
          label={t("admin.auditEvents.filters.trigger")}
          count={count}
        />
      }
    >
      <div className="w-72 max-w-full space-y-4">
        <div className="flex items-center justify-between font-mono text-[11px] font-medium tracking-[0.06em] text-fg-subtle uppercase">
          <span>{t("admin.auditEvents.filters.trigger")}</span>
          <button
            type="button"
            className="rounded-sm text-xs font-medium tracking-normal text-accent-text normal-case hover:underline focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:outline-none"
            onClick={() => {
              onChange(NO_FILTERS);
            }}
          >
            {t("admin.dashboard.show.activity.filters.clear")}
          </button>
        </div>

        <section aria-labelledby={`${idPrefix}-period`}>
          <h3 id={`${idPrefix}-period`} className={GROUP_HEADING}>
            {t("admin.dashboard.show.activity.filters.period")}
          </h3>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <Button
                key={preset}
                type="button"
                intent="outline"
                size="sm"
                aria-pressed={value.period === preset}
                className="aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-accent-text"
                onClick={() => {
                  onChange({
                    ...value,
                    period: value.period === preset ? null : preset,
                    from: "",
                    to: "",
                  });
                }}
              >
                {t(`admin.dashboard.show.activity.filters.${preset}`)}
              </Button>
            ))}
          </div>
        </section>

        <section aria-labelledby={`${idPrefix}-custom`}>
          <h3 id={`${idPrefix}-custom`} className={GROUP_HEADING}>
            {t("admin.dashboard.show.activity.filters.customRange")}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label htmlFor={`${idPrefix}-from`}>
                {t("admin.auditEvents.filters.fromLabel")}
              </Label>
              <DateField
                id={`${idPrefix}-from`}
                label={t("admin.auditEvents.filters.fromLabel")}
                placeholder={t(
                  "admin.dashboard.show.activity.filters.datePlaceholder",
                )}
                value={value.from}
                max={value.to || undefined}
                onChange={(from) => {
                  onChange({ ...value, period: null, from });
                }}
              />
            </div>
            <div>
              <Label htmlFor={`${idPrefix}-to`}>
                {t("admin.auditEvents.filters.toLabel")}
              </Label>
              <DateField
                id={`${idPrefix}-to`}
                label={t("admin.auditEvents.filters.toLabel")}
                placeholder={t(
                  "admin.dashboard.show.activity.filters.datePlaceholder",
                )}
                value={value.to}
                min={value.from || undefined}
                onChange={(to) => {
                  onChange({ ...value, period: null, to });
                }}
              />
            </div>
          </div>
        </section>

        <MultiSelect
          id={`${idPrefix}-types`}
          label={t("admin.auditEvents.filters.eventTypesLabel")}
          options={eventTypeOptions}
          selected={value.eventTypes}
          onChange={(eventTypes) => {
            onChange({ ...value, eventTypes });
          }}
          searchPlaceholder={t("admin.auditEvents.filters.searchPlaceholder")}
          summary={(selectedOptions) =>
            selectedOptions.length === 0
              ? t("admin.auditEvents.filters.allTypes")
              : t("admin.auditEvents.filters.selectedCount", {
                  count: selectedOptions.length,
                })
          }
        />
      </div>
    </Popover>
  );
}
