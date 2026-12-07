import { AnimatePresence } from "motion/react";
import { Dialog as RadixDialog } from "radix-ui";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

import BackdropFade from "@/components/motion/BackdropFade";
import BlurPop from "@/components/motion/BlurPop";

import { commandPalette } from "./CommandPalette.variants";
import CommandPaletteBody from "./command-palette-body/CommandPaletteBody";
import { useCommandPalette } from "./CommandPaletteContext";

export default function CommandPalette() {
  const { t } = useTranslation();
  const { open, setOpen } = useCommandPalette();
  const slots = commandPalette();
  const returnFocusTo = useRef<HTMLElement | null>(null);

  return (
    <RadixDialog.Root open={open} onOpenChange={setOpen}>
      <AnimatePresence>
        {open && (
          <RadixDialog.Portal forceMount>
            <RadixDialog.Overlay asChild forceMount>
              <BackdropFade className={slots.overlay()} />
            </RadixDialog.Overlay>
            <RadixDialog.Content
              asChild
              forceMount
              aria-describedby={undefined}
              onOpenAutoFocus={() => {
                returnFocusTo.current =
                  document.activeElement instanceof HTMLElement
                    ? document.activeElement
                    : null;
              }}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                returnFocusTo.current?.focus();
              }}
            >
              <BlurPop
                side="top"
                scale={0.96}
                distance={12}
                blur={8}
                enterDuration={0.32}
                exitDuration={0.18}
                className={slots.content()}
              >
                <RadixDialog.Title className="sr-only">
                  {t("shared.commandPalette.label")}
                </RadixDialog.Title>
                <CommandPaletteBody
                  onClose={() => {
                    setOpen(false);
                  }}
                />
              </BlurPop>
            </RadixDialog.Content>
          </RadixDialog.Portal>
        )}
      </AnimatePresence>
    </RadixDialog.Root>
  );
}
