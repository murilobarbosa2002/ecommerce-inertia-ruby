import { AnimatePresence } from "motion/react";
import { Tooltip as RadixTooltip } from "radix-ui";
import { useState } from "react";

import BlurPop from "@/components/motion/BlurPop";

import { type TooltipProps } from "./Tooltip.types";
import { tooltipArrow, tooltipContent } from "./Tooltip.variants";

export default function Tooltip({
  content,
  side = "top",
  children,
}: TooltipProps) {
  const hasContent = Boolean(content);
  const [open, setOpen] = useState(false);
  const isOpen = hasContent && open;

  return (
    <RadixTooltip.Provider delayDuration={200}>
      <RadixTooltip.Root
        open={isOpen}
        onOpenChange={(next) => {
          setOpen(hasContent && next);
        }}
      >
        <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
        <AnimatePresence>
          {isOpen && (
            <RadixTooltip.Portal forceMount>
              <RadixTooltip.Content
                asChild
                side={side}
                sideOffset={8}
                forceMount
              >
                <BlurPop side={side} className={tooltipContent()}>
                  {content}
                  <RadixTooltip.Arrow
                    width={10}
                    height={5}
                    className={tooltipArrow()}
                  />
                </BlurPop>
              </RadixTooltip.Content>
            </RadixTooltip.Portal>
          )}
        </AnimatePresence>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
}
