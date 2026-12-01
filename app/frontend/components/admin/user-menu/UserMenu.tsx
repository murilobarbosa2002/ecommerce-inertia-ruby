import { Link } from "@inertiajs/react";
import { ChevronDown, LogOut, UserRound } from "lucide-react";
import { useTranslation } from "react-i18next";

import Avatar from "@/components/shared/avatar/Avatar";
import getInitials from "@/lib/getInitials";
import DropdownMenu from "@/components/shared/dropdown-menu/DropdownMenu";
import DropdownMenuContent from "@/components/shared/dropdown-menu/dropdown-menu-content/DropdownMenuContent";
import DropdownMenuItem from "@/components/shared/dropdown-menu/dropdown-menu-item/DropdownMenuItem";
import DropdownMenuLabel from "@/components/shared/dropdown-menu/dropdown-menu-label/DropdownMenuLabel";
import DropdownMenuSeparator from "@/components/shared/dropdown-menu/dropdown-menu-separator/DropdownMenuSeparator";
import DropdownMenuTrigger from "@/components/shared/dropdown-menu/dropdown-menu-trigger/DropdownMenuTrigger";
import Tooltip from "@/components/shared/tooltip/Tooltip";

import { type UserMenuProps } from "./UserMenu.types";

export default function UserMenu({
  name,
  email,
  roleName,
  profileHref,
  onSignOut,
  variant = "topbar",
  collapsed = false,
}: UserMenuProps) {
  const { t } = useTranslation();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        {variant === "sidebar" ? (
          <button
            type="button"
            aria-label={t("shared.panelLayout.userMenu.label")}
            data-user-menu="sidebar"
            className={`flex w-full items-center gap-2 rounded-control text-left transition-colors select-none hover:bg-surface-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${collapsed ? "justify-center" : ""}`}
          >
            <span
              aria-hidden="true"
              className="grid size-6.5 shrink-0 place-items-center rounded-full bg-accent-soft text-[11px] font-medium text-accent-text"
            >
              {getInitials(name)}
            </span>
            {!collapsed && (
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13.5px] font-medium tracking-[-0.005em] text-fg">
                  {name}
                </span>
                <span className="block truncate text-[11.5px] tracking-[-0.005em] text-fg-subtle">
                  {roleName}
                </span>
              </span>
            )}
          </button>
        ) : (
          <button
            type="button"
            aria-label={t("shared.panelLayout.userMenu.label")}
            className="flex items-center gap-2 rounded-full p-1 pr-2 transition-colors select-none hover:bg-surface-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <Avatar name={name} size="sm" />
            <ChevronDown
              className="hidden size-4 text-fg-muted sm:block"
              aria-hidden="true"
            />
          </button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side={variant === "sidebar" ? "top" : "bottom"}
        align={variant === "sidebar" ? "start" : "end"}
      >
        <DropdownMenuLabel>
          <Tooltip content={name}>
            <span className="block truncate text-sm font-semibold text-fg">
              {name}
            </span>
          </Tooltip>
          <Tooltip content={email}>
            <span className="block truncate text-xs text-fg-subtle">
              {email}
            </span>
          </Tooltip>
          <span className="block truncate">{roleName}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={profileHref}>
            <UserRound className="size-4" aria-hidden="true" />
            {t("shared.panelLayout.profile")}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem tone="danger" onSelect={onSignOut}>
          <LogOut className="size-4" aria-hidden="true" />
          {t("shared.panelLayout.signOut")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
