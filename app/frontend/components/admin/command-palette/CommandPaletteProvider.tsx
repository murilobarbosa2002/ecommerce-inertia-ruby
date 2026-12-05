import { type ReactNode } from "react";

import CommandPalette from "./CommandPalette";
import { CommandPaletteContext } from "./CommandPaletteContext";
import useCommandPaletteState from "./useCommandPaletteState";

export default function CommandPaletteProvider({
  children,
}: {
  children: ReactNode;
}) {
  const palette = useCommandPaletteState();

  return (
    <CommandPaletteContext.Provider value={palette}>
      {children}
      <CommandPalette />
    </CommandPaletteContext.Provider>
  );
}
