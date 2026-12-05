import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useCommandPalette } from "@/components/admin/command-palette/CommandPaletteContext";
import Tooltip from "@/components/shared/tooltip/Tooltip";

import { type SidebarSearchProps } from "./SidebarSearch.types";

export default function SidebarSearch({
  collapsed = false,
}: SidebarSearchProps) {
  const { t } = useTranslation();
  const { setOpen } = useCommandPalette();
  const label = t("shared.panelLayout.sidebar.search");
  const shortcut = t("shared.panelLayout.sidebar.searchShortcut");

  const control = (
    <button
      type="button"
      data-sidebar-search=""
      aria-haspopup="dialog"
      aria-label={collapsed ? `${label} (${shortcut})` : label}
      onClick={() => {
        setOpen(true);
      }}
      className={`flex h-8 items-center gap-2 rounded-control border border-field bg-canvas/55 text-[13.5px] whitespace-nowrap text-fg-subtle transition-colors hover:border-fg-subtle ${collapsed ? "w-full justify-center px-0" : "w-full px-2.5"}`}
    >
      <Search className="size-[15px] shrink-0" aria-hidden="true" />
      {!collapsed && (
        <>
          <span className="flex-1 text-left">{label}</span>
          <kbd className="rounded-sm border border-line-strong px-[5px] font-mono text-[11px] leading-[normal] text-fg-muted">
            {shortcut}
          </kbd>
        </>
      )}
    </button>
  );

  if (!collapsed) return control;

  return (
    <Tooltip content={`${label} (${shortcut})`} side="right">
      <span className="block">{control}</span>
    </Tooltip>
  );
}
