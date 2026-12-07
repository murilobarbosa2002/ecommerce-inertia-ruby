import { AnimatePresence } from "motion/react";
import { AlertDialog as RadixAlertDialog } from "radix-ui";

import BackdropFade from "@/components/motion/BackdropFade";
import BlurPop from "@/components/motion/BlurPop";
import Button from "@/components/shared/button/Button";

import { type ConfirmDialogProps } from "./ConfirmDialog.types";
import {
  confirmDialogContent,
  confirmDialogOverlay,
} from "./ConfirmDialog.variants";

export default function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  confirmIntent = "primary",
}: ConfirmDialogProps) {
  return (
    <RadixAlertDialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <RadixAlertDialog.Portal forceMount>
            <RadixAlertDialog.Overlay asChild forceMount>
              <BackdropFade className={confirmDialogOverlay()} />
            </RadixAlertDialog.Overlay>
            <RadixAlertDialog.Content asChild forceMount>
              <BlurPop
                side="top"
                scale={0.94}
                distance={14}
                blur={8}
                enterDuration={0.34}
                exitDuration={0.2}
                className={confirmDialogContent()}
              >
                <RadixAlertDialog.Title className="mb-2 text-lg font-semibold text-fg">
                  {title}
                </RadixAlertDialog.Title>
                <RadixAlertDialog.Description className="mb-4 text-sm text-fg-muted">
                  {description}
                </RadixAlertDialog.Description>
                <div className="flex justify-end gap-2">
                  <RadixAlertDialog.Cancel asChild>
                    <Button type="button" intent="outline">
                      {cancelLabel}
                    </Button>
                  </RadixAlertDialog.Cancel>
                  <RadixAlertDialog.Action asChild>
                    <Button
                      type="button"
                      intent={confirmIntent}
                      onClick={onConfirm}
                    >
                      {confirmLabel}
                    </Button>
                  </RadixAlertDialog.Action>
                </div>
              </BlurPop>
            </RadixAlertDialog.Content>
          </RadixAlertDialog.Portal>
        )}
      </AnimatePresence>
    </RadixAlertDialog.Root>
  );
}
