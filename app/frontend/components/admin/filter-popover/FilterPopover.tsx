import { useId } from "react";

import FilterChip from "@/components/admin/filter-chip/FilterChip";
import Button from "@/components/shared/button/Button";
import Checkbox from "@/components/shared/checkbox/Checkbox";
import Label from "@/components/shared/label/Label";
import Popover from "@/components/shared/popover/Popover";

import { type FilterPopoverProps } from "./FilterPopover.types";

// Chip de filtro que abre um popover de opções marcáveis, com a contagem no
// chip e "Limpar" no cabeçalho. Fecha com Esc e clique fora e devolve o foco
// ao chip (Radix Popover); no celular vira uma gaveta. O filtro em si continua
// no servidor: este componente só edita a lista de valores escolhidos.
export default function FilterPopover({
  label,
  options,
  selected,
  onChange,
  clearLabel,
  emptyLabel,
}: FilterPopoverProps) {
  const groupId = useId();

  const toggle = (value: string, checked: boolean) => {
    onChange(
      checked
        ? [...selected, value]
        : selected.filter((current) => current !== value),
    );
  };

  return (
    <Popover
      drawerOnMobile
      title={label}
      trigger={<FilterChip label={label} count={selected.length} />}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h3 id={groupId} className="text-sm font-semibold text-fg">
            {label}
          </h3>
          <Button
            type="button"
            intent="secondary"
            size="sm"
            disabled={selected.length === 0}
            onClick={() => {
              onChange([]);
            }}
          >
            {clearLabel}
          </Button>
        </div>

        {options.length === 0 ? (
          <p className="text-sm text-fg-muted">{emptyLabel}</p>
        ) : (
          <div role="group" aria-labelledby={groupId} className="space-y-0.5">
            {options.map((option) => {
              const id = `${groupId}-${option.value}`;

              return (
                <div
                  key={option.value}
                  className="flex h-8 items-center gap-2.5 rounded-control px-2 hover:bg-surface-muted"
                >
                  <Checkbox
                    id={id}
                    checked={selected.includes(option.value)}
                    onCheckedChange={(checked) => {
                      toggle(option.value, checked === true);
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
        )}
      </div>
    </Popover>
  );
}
