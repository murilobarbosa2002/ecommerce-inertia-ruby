import { type ComponentPropsWithoutRef } from "react";
import { type RadioGroup } from "radix-ui";

export interface SegmentedControlOption {
  value: string;
  label: string;
}

export type SegmentedControlProps = Omit<
  ComponentPropsWithoutRef<typeof RadioGroup.Root>,
  "children" | "aria-label" | "orientation"
> & {
  // Nome acessível do grupo (ex. "Período"): obrigatório, o controle não tem
  // rótulo visível próprio.
  label: string;
  options: SegmentedControlOption[];
};
