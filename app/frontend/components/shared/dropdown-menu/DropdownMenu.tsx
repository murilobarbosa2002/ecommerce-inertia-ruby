import { DropdownMenu as RadixDropdownMenu } from "radix-ui";

import { type DropdownMenuProps } from "./DropdownMenu.types";

export default function DropdownMenu(props: DropdownMenuProps) {
  return <RadixDropdownMenu.Root {...props} />;
}
