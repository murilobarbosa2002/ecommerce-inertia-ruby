import { createContext, type ReactNode, useContext } from "react";

export interface BarActionState {
  node: ReactNode;
  visible: boolean;
}

export interface BarActionContextValue {
  setBarAction: (state: BarActionState) => void;
}

export const BarActionContext = createContext<BarActionContextValue | null>(
  null,
);

export function useBarAction(): BarActionContextValue | null {
  return useContext(BarActionContext);
}
