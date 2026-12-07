import { format, parseISO } from "date-fns";
import { CalendarDays } from "lucide-react";
import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { ptBR } from "react-day-picker/locale";
import "react-day-picker/style.css";

import { dayPickerClassNames } from "@/components/shared/date-range-picker/DateRangePicker.classNames";
import { input } from "@/components/shared/input/Input.variants";
import Popover from "@/components/shared/popover/Popover";

import { type DateFieldProps } from "./DateField.types";

const ISO_DAY = "yyyy-MM-dd";

export default function DateField({
  id,
  value,
  onChange,
  label,
  placeholder,
  min,
  max,
}: DateFieldProps) {
  const [open, setOpen] = useState(false);
  const selected = value ? parseISO(value) : undefined;
  const display = selected ? format(selected, "dd/MM/yyyy") : placeholder;

  return (
    <Popover
      align="start"
      open={open}
      onOpenChange={setOpen}
      trigger={
        <button
          id={id}
          type="button"
          aria-label={`${label}: ${selected ? display : placeholder}`}
          className={input({
            className:
              "flex items-center justify-between gap-2 text-left whitespace-nowrap",
          })}
        >
          <span className={selected ? "text-fg" : "text-fg-subtle"}>
            {display}
          </span>
          <CalendarDays
            className="size-4 shrink-0 text-fg-subtle"
            aria-hidden="true"
          />
        </button>
      }
    >
      <DayPicker
        mode="single"
        fixedWeeks
        locale={ptBR}
        selected={selected}
        defaultMonth={selected}
        disabled={[
          ...(min ? [{ before: parseISO(min) }] : []),
          ...(max ? [{ after: parseISO(max) }] : []),
        ]}
        onSelect={(date) => {
          onChange(date ? format(date, ISO_DAY) : "");
          setOpen(false);
        }}
        classNames={{
          ...dayPickerClassNames,
          selected:
            "[&>button]:bg-accent [&>button]:font-medium [&>button]:text-accent-fg [&>button]:shadow-[0_0_10px_-2px_var(--color-accent)] [&>button:hover]:bg-accent",
        }}
      />
    </Popover>
  );
}
