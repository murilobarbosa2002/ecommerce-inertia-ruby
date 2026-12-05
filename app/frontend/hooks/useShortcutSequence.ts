import { usePage } from "@inertiajs/react";

import quickActions from "@/config/quickActions";
import { formatSequence } from "@/lib/quick-actions/shortcutBindings";
import { activeShortcuts } from "@/lib/shortcuts/shortcuts";
import { type SharedProps } from "@/types";

// A sequência de teclas que a conta tem para uma página do catálogo, já
// formatada ("N A"), ou null quando não há atalho ativo para ela (atalhos
// desligados, página não fixada, sem permissão ou sem tecla).
export default function useShortcutSequence(actionKey: string): string | null {
  const {
    props: { keyboard_shortcuts: preferences, current_admin_permissions },
  } = usePage<SharedProps>();
  if (!preferences) return null;

  const target = activeShortcuts(quickActions, current_admin_permissions, {
    enabled: preferences.enabled,
    bindings: preferences.bindings,
    pinnedKeys: preferences.pinned_keys,
  }).find((candidate) => candidate.action.key === actionKey);

  return target ? formatSequence(target.sequence) : null;
}
