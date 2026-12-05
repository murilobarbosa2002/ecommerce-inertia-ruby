import { createContext, useContext } from "react";

export interface CommandPaletteContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export const CommandPaletteContext = createContext<CommandPaletteContextValue>({
  open: false,
  // eslint-disable-next-line @typescript-eslint/no-empty-function -- padrão sem Provider
  setOpen: () => {},
});

export function useCommandPalette(): CommandPaletteContextValue {
  return useContext(CommandPaletteContext);
}
