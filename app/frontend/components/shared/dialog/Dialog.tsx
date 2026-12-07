import { AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Dialog as RadixDialog } from "radix-ui";
import { useTranslation } from "react-i18next";

import BackdropFade from "@/components/motion/BackdropFade";
import BlurPop from "@/components/motion/BlurPop";

import { type DialogProps } from "./Dialog.types";
import { dialogContent, dialogOverlay } from "./Dialog.variants";

export default function Dialog({
  open,
  title,
  description,
  children,
  onOpenChange,
  width,
}: DialogProps) {
  const { t } = useTranslation();
  const closable = Boolean(onOpenChange);

  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <RadixDialog.Portal forceMount>
            <RadixDialog.Overlay asChild forceMount>
              <BackdropFade className={dialogOverlay()} />
            </RadixDialog.Overlay>
            <RadixDialog.Content
              asChild
              forceMount
              onEscapeKeyDown={(event) => {
                if (!closable) event.preventDefault();
              }}
              onPointerDownOutside={(event) => {
                if (!closable) event.preventDefault();
              }}
            >
              <BlurPop
                side="top"
                scale={0.94}
                distance={14}
                blur={8}
                enterDuration={0.34}
                exitDuration={0.2}
                className={dialogContent({ width })}
              >
                {closable && (
                  <RadixDialog.Close
                    aria-label={t("shared.dialog.close")}
                    className="absolute top-4 right-4 text-fg-subtle hover:text-fg"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </RadixDialog.Close>
                )}
                <RadixDialog.Title className="mb-2 text-lg font-semibold text-fg">
                  {title}
                </RadixDialog.Title>
                {description && (
                  <RadixDialog.Description className="mb-4 text-sm text-fg-muted">
                    {description}
                  </RadixDialog.Description>
                )}
                {children}
              </BlurPop>
            </RadixDialog.Content>
          </RadixDialog.Portal>
        )}
      </AnimatePresence>
    </RadixDialog.Root>
  );
}
