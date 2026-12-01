import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";

import Tooltip from "@/components/shared/tooltip/Tooltip";

import { type SidebarSearchProps } from "./SidebarSearch.types";

export default function SidebarSearch({
  collapsed = false,
}: SidebarSearchProps) {
  const { t } = useTranslation();
  const soon = t("shared.panelLayout.sidebar.searchSoon");

  const control = (
    <button
      type="button"
      disabled
      aria-disabled="true"
      data-sidebar-search=""
      aria-label={`${t("shared.panelLayout.sidebar.search")} (${soon})`}
      className={`flex h-8 items-center gap-2 rounded-control border border-line bg-surface-muted/60 text-sm text-fg-subtle disabled:cursor-not-allowed ${collapsed ? "mx-auto size-10 justify-center" : "w-full px-2.5"}`}
    >
      <Search className="size-4 shrink-0" aria-hidden="true" />
      {!collapsed && (
        <>
          <span className="flex-1 text-left">
            {t("shared.panelLayout.sidebar.search")}
          </span>
          <kbd className="rounded-sm border border-line bg-surface px-1.5 font-mono text-xs">
            {t("shared.panelLayout.sidebar.searchShortcut")}
          </kbd>
        </>
      )}
    </button>
  );

  return (
    <div className="px-3 pb-1">
      <Tooltip content={soon} side="right">
        <span className="block">{control}</span>
      </Tooltip>
    </div>
  );
}
