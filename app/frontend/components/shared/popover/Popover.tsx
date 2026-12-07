import {
  cloneElement,
  isValidElement,
  useState,
  type ReactElement,
} from "react";
import { AnimatePresence } from "motion/react";
import { Popover as RadixPopover } from "radix-ui";

import BlurPop from "@/components/motion/BlurPop";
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
  open: controlledOpen,
  onOpenChange,
}: PopoverProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = (next: boolean) => {
    setInternalOpen(next);
    onOpenChange?.(next);
  };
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
              <BlurPop
                side="bottom"
                scale={0.95}
                distance={8}
                blur={6}
                enterDuration={0.28}
                exitDuration={0.16}
                className={popoverContent()}
              >
                <div className={popoverScrollArea()}>{children}</div>
              </BlurPop>
            </RadixPopover.Content>
          </RadixPopover.Portal>
        )}
      </AnimatePresence>
    </RadixPopover.Root>
  );
}
