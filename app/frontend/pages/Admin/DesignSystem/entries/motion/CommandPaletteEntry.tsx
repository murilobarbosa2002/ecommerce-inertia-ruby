import { useTranslation } from "react-i18next";

import { useCommandPalette } from "@/components/admin/command-palette/CommandPaletteContext";
import Button from "@/components/shared/button/Button";

export default function CommandPaletteEntry() {
  const { t } = useTranslation();
  const { setOpen } = useCommandPalette();

  return (
    <div className="flex flex-col items-start gap-3 p-4">
      <Button
        type="button"
        intent="outline"
        size="sm"
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true);
        }}
      >
        {t("admin.designSystem.demo.commandPalette.open")}
      </Button>
      <p className="text-xs text-fg-muted">
        {t("admin.designSystem.demo.commandPalette.note")}
      </p>
    </div>
  );
}
