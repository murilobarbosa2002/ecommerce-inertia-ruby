import { router, usePage } from "@inertiajs/react";
import { useMemo } from "react";

import ShortcutHint from "@/components/admin/shortcut-hint/ShortcutHint";
import quickActions from "@/config/quickActions";
import useKeyboardShortcuts from "@/hooks/useKeyboardShortcuts";
import { activeShortcuts, optionsFor } from "@/lib/shortcuts/shortcuts";
import { type SharedProps } from "@/types";

export default function KeyboardShortcuts() {
  const {
    props: { keyboard_shortcuts: preferences, current_admin_permissions },
  } = usePage<SharedProps>();

  const targets = useMemo(
    () =>
      preferences
        ? activeShortcuts(quickActions, current_admin_permissions, {
            enabled: preferences.enabled,
            bindings: preferences.bindings,
            pinnedKeys: preferences.pinned_keys,
          })
        : [],
    [preferences, current_admin_permissions],
  );

  const pending = useKeyboardShortcuts(targets, (target) => {
    router.visit(target.action.href());
  });

  return (
    <ShortcutHint
      prefix={pending}
      options={pending ? optionsFor(targets, pending) : []}
    />
  );
}
