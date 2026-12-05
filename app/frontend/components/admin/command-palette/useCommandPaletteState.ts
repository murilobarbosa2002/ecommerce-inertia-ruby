import { useEffect, useMemo, useState } from "react";

import { isModalOpen } from "@/lib/shortcuts/shortcuts";

import { type CommandPaletteContextValue } from "./CommandPaletteContext";

export default function useCommandPaletteState(): CommandPaletteContextValue {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.isComposing) return;
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) {
        return;
      }
      if (event.key.toLowerCase() !== "k") return;

      event.preventDefault();
      setOpen((current) => (current ? false : !isModalOpen(document)));
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return useMemo(() => ({ open, setOpen }), [open]);
}
