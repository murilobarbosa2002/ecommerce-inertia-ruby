import { ChevronDown } from "lucide-react";
import { Select as RadixSelect } from "radix-ui";

import { type SelectProps } from "./Select.types";
import {
  selectContent,
  selectItem,
  selectTrigger,
  selectValue,
} from "./Select.variants";

export default function Select({
  value,
  onValueChange,
  options,
  placeholder,
  id,
  name,
}: SelectProps) {
  return (
    <RadixSelect.Root value={value} onValueChange={onValueChange} name={name}>
      <RadixSelect.Trigger id={id} className={selectTrigger()}>
        <span className={selectValue()}>
          <RadixSelect.Value placeholder={placeholder} />
        </span>
        <RadixSelect.Icon>
          <ChevronDown className="size-4" aria-hidden="true" />
        </RadixSelect.Icon>
      </RadixSelect.Trigger>
      <RadixSelect.Portal>
        <RadixSelect.Content
          className={selectContent()}
          position="popper"
          sideOffset={4}
        >
          <RadixSelect.Viewport>
            {options.map((option) => (
              <RadixSelect.Item
                key={option.value}
                value={option.value}
                className={selectItem()}
              >
                <RadixSelect.ItemText>{option.label}</RadixSelect.ItemText>
              </RadixSelect.Item>
            ))}
          </RadixSelect.Viewport>
        </RadixSelect.Content>
      </RadixSelect.Portal>
    </RadixSelect.Root>
  );
}
