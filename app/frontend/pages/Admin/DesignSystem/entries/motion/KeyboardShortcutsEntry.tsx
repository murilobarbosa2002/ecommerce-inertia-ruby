import { useTranslation } from "react-i18next";

import ShortcutHint from "@/components/admin/shortcut-hint/ShortcutHint";
import { button } from "@/components/shared/button/Button.variants";
import ShortcutKey from "@/components/shared/shortcut-key/ShortcutKey";
import quickActions from "@/config/quickActions";
import { activeShortcuts, optionsFor } from "@/lib/shortcuts/shortcuts";

const ALL_PERMISSIONS = [
  "manage_admins",
  "manage_roles",
  "manage_store_settings",
  "view_audit_log",
];

const shortcuts = activeShortcuts(quickActions, ALL_PERMISSIONS, {
  enabled: true,
  bindings: {},
  pinnedKeys: ["new_admin", "new_role", "store_settings", "admins", "roles"],
});

export default function KeyboardShortcutsEntry() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex flex-wrap items-start gap-4">
        <ShortcutHint prefix="g" options={optionsFor(shortcuts, "g")} inline />
        <ShortcutHint prefix="n" options={optionsFor(shortcuts, "n")} inline />
      </div>
      <div>
        <span className={button({ intent: "primary", size: "sm" })}>
          {t("admin.designSystem.demo.shortcuts.button")}
          <ShortcutKey>N A</ShortcutKey>
        </span>
      </div>
      <p className="text-xs text-fg-muted">
        {t("admin.designSystem.demo.shortcuts.note")}
      </p>
    </div>
  );
}
