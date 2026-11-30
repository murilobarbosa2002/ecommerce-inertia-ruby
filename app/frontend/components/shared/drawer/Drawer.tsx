import { AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Dialog as RadixDialog } from "radix-ui";
import { useTranslation } from "react-i18next";

import ScaleFade from "@/components/motion/ScaleFade";
import SlideFade from "@/components/motion/SlideFade";
import useMediaQuery from "@/hooks/useMediaQuery";

import { type DrawerProps } from "./Drawer.types";
import { drawerContent, drawerOverlay } from "./Drawer.variants";

const SIDE_DRAWER_QUERY = "(min-width: 1024px)";
const SIDE_TRAVEL = 400;
const DISMISS_OFFSET = 120;
const DISMISS_VELOCITY = 500;

export function shouldDismissOnDrag(offsetY: number, velocityY: number) {
  return offsetY > DISMISS_OFFSET || velocityY > DISMISS_VELOCITY;
}

export default function Drawer({
  open,
  onOpenChange,
  title,
  children,
  onCloseAutoFocus,
}: DrawerProps) {
  const { t } = useTranslation();
  const side = useMediaQuery(SIDE_DRAWER_QUERY);

  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <RadixDialog.Portal forceMount>
            <RadixDialog.Overlay asChild forceMount>
              <ScaleFade scale={1} duration={0.2} className={drawerOverlay()} />
            </RadixDialog.Overlay>
            <RadixDialog.Content
              asChild
              forceMount
              aria-describedby={undefined}
              onCloseAutoFocus={onCloseAutoFocus}
            >
              <SlideFade
                direction={side ? "left" : "up"}
                duration={side ? 0.5 : 0.2}
                distance={side ? SIDE_TRAVEL : undefined}
                data-drawer-placement={side ? "side" : "bottom"}
                className={drawerContent({
                  placement: side ? "side" : "bottom",
                })}
                {...(side
                  ? {}
                  : {
                      drag: "y" as const,
                      dragConstraints: { top: 0 },
                      dragElastic: { top: 0, bottom: 0.5 },
                      dragSnapToOrigin: true,
                      onDragEnd: (
                        _event: unknown,
                        info: {
                          offset: { y: number };
                          velocity: { y: number };
                        },
                      ) => {
                        if (
                          shouldDismissOnDrag(info.offset.y, info.velocity.y)
                        ) {
                          onOpenChange(false);
                        }
                      },
                    })}
              >
                {!side && (
                  <div
                    className="mx-auto mb-4 h-1.5 w-10 shrink-0 rounded-full bg-line-strong"
                    aria-hidden="true"
                  />
                )}
                <div className="mb-4 flex items-center justify-between gap-4">
                  <RadixDialog.Title className="truncate text-base font-semibold text-fg">
                    {title}
                  </RadixDialog.Title>
                  <RadixDialog.Close
                    aria-label={t("shared.dialog.close")}
                    className="shrink-0 text-fg-subtle hover:text-fg"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </RadixDialog.Close>
                </div>
                {children}
              </SlideFade>
            </RadixDialog.Content>
          </RadixDialog.Portal>
        )}
      </AnimatePresence>
    </RadixDialog.Root>
  );
}
