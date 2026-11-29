import {
  cloneElement,
  isValidElement,
  useState,
  type ReactElement,
} from "react";
import { AnimatePresence } from "motion/react";
import { Popover as RadixPopover } from "radix-ui";

import ScaleFade from "@/components/motion/ScaleFade";
import Drawer from "@/components/shared/drawer/Drawer";
import useMediaQuery from "@/hooks/useMediaQuery";

import { type PopoverProps } from "./Popover.types";
import { popoverContent, popoverScrollArea } from "./Popover.variants";

export default function Popover({
  trigger,
  children,
  align = "end",
  drawerOnMobile = false,
  title,
}: PopoverProps) {
  const [open, setOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 1023px)");

  if (drawerOnMobile && isMobile) {
    const clonedTrigger = isValidElement(trigger)
      ? cloneElement(trigger as ReactElement<{ onClick?: () => void }>, {
          onClick: () => {
            setOpen(true);
          },
        })
      : trigger;

    return (
      <>
        {clonedTrigger}
        <Drawer open={open} onOpenChange={setOpen} title={title}>
          {children}
        </Drawer>
      </>
    );
  }

  return (
    <RadixPopover.Root open={open} onOpenChange={setOpen}>
      <RadixPopover.Trigger asChild>{trigger}</RadixPopover.Trigger>
      <AnimatePresence>
        {open && (
          <RadixPopover.Portal forceMount>
            <RadixPopover.Content
              asChild
              align={align}
              sideOffset={8}
              forceMount
            >
              <ScaleFade className={popoverContent()}>
                <div className={popoverScrollArea()}>{children}</div>
              </ScaleFade>
            </RadixPopover.Content>
          </RadixPopover.Portal>
        )}
      </AnimatePresence>
    </RadixPopover.Root>
  );
}
