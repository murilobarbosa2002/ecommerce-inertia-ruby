import { AnimatePresence } from "motion/react";
import { Dialog as RadixDialog } from "radix-ui";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

import ScaleFade from "@/components/motion/ScaleFade";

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
              <ScaleFade scale={1} duration={0.2} className={slots.overlay()} />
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
              <ScaleFade duration={0.2} className={slots.content()}>
                <RadixDialog.Title className="sr-only">
                  {t("shared.commandPalette.label")}
                </RadixDialog.Title>
                <CommandPaletteBody
                  onClose={() => {
                    setOpen(false);
                  }}
                />
              </ScaleFade>
            </RadixDialog.Content>
          </RadixDialog.Portal>
        )}
      </AnimatePresence>
    </RadixDialog.Root>
  );
}
