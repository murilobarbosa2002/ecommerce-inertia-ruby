import { DropdownMenu as RadixDropdownMenu } from "radix-ui";
import { useState } from "react";

import { type DropdownMenuProps } from "./DropdownMenu.types";
import DropdownMenuOpenContext from "./DropdownMenuOpenContext";

export default function DropdownMenu({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  ...props
}: DropdownMenuProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = controlledOpen ?? internalOpen;

  return (
    <DropdownMenuOpenContext value={open}>
      <RadixDropdownMenu.Root
        open={open}
        onOpenChange={(next) => {
          setInternalOpen(next);
          onOpenChange?.(next);
        }}
        {...props}
      />
    </DropdownMenuOpenContext>
  );
}
