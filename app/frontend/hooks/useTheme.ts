import { useCallback, useSyncExternalStore } from "react";

import useMotionDisabled from "@/hooks/useMotionDisabled";
import {
  defaultOrigin,
  isThemeTransitionRunning,
  runThemeTransition,
  supportsViewTransitions,
  type ThemeTransitionOrigin,
} from "@/lib/theme/themeTransition";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

const listeners = new Set<() => void>();

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  return () => listeners.delete(onStoreChange);
}

// Lê a classe real da <html>, já aplicada pelo script inline em
// application.html.erb antes do primeiro paint (docs/adr/0020) — não há
// estado React próprio, pra nunca divergir do que está de fato na tela.
function getSnapshot(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem(STORAGE_KEY, theme);
  listeners.forEach((listener) => {
    listener();
  });
}

export default function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot);
  const motionDisabled = useMotionDisabled();

  // Com a API de View Transitions e sem movimento reduzido, a troca é uma
  // revelação circular a partir de `origin` (docs/adr/0046, DESIGN.md seção 9);
  // sem a API ou com movimento reduzido, é direta. Um clique durante uma
  // transição em andamento é ignorado: uma segunda transição cancelaria a
  // primeira e deixaria a tela presa nas imagens estáticas.
  const toggleTheme = useCallback(
    (origin?: ThemeTransitionOrigin) => {
      if (isThemeTransitionRunning()) return;

      const next: Theme = theme === "dark" ? "light" : "dark";

      if (motionDisabled || !supportsViewTransitions()) {
        applyTheme(next);
        return;
      }

      runThemeTransition(() => {
        applyTheme(next);
      }, origin ?? defaultOrigin());
    },
    [theme, motionDisabled],
  );

  return { theme, toggleTheme };
}
