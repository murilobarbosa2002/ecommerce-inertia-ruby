import { type ComponentPropsWithoutRef } from "react";
import { type Switch } from "radix-ui";

export type SwitchProps = Omit<
  ComponentPropsWithoutRef<typeof Switch.Root>,
  "children"
>;
