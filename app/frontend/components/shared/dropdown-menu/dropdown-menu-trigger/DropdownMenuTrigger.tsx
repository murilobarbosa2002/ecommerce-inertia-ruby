import { DropdownMenu as RadixDropdownMenu } from "radix-ui";

import { type DropdownMenuTriggerProps } from "./DropdownMenuTrigger.types";

export default function DropdownMenuTrigger({
  asChild = true,
  ...props
}: DropdownMenuTriggerProps) {
  return <RadixDropdownMenu.Trigger asChild={asChild} {...props} />;
}
