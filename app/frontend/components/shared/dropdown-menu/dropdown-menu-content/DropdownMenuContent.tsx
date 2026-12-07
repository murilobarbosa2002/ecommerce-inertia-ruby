import { AnimatePresence } from "motion/react";
import { DropdownMenu as RadixDropdownMenu } from "radix-ui";
import { use } from "react";

import BlurPop from "@/components/motion/BlurPop";

import DropdownMenuOpenContext from "../DropdownMenuOpenContext";
import { type DropdownMenuContentProps } from "./DropdownMenuContent.types";
import { dropdownMenuContent } from "./DropdownMenuContent.variants";

export default function DropdownMenuContent({
  className,
  sideOffset = 8,
  align = "end",
  side = "bottom",
  children,
  ...props
}: DropdownMenuContentProps) {
  const open = use(DropdownMenuOpenContext);

  return (
    <AnimatePresence>
      {open && (
        <RadixDropdownMenu.Portal forceMount>
          <RadixDropdownMenu.Content
            asChild
            forceMount
            sideOffset={sideOffset}
            align={align}
            side={side}
            {...props}
          >
            <BlurPop
              side={side}
              scale={0.94}
              distance={6}
              blur={8}
              enterDuration={0.32}
              exitDuration={0.18}
              className={dropdownMenuContent({ className })}
            >
              {children}
            </BlurPop>
          </RadixDropdownMenu.Content>
        </RadixDropdownMenu.Portal>
      )}
    </AnimatePresence>
  );
}
