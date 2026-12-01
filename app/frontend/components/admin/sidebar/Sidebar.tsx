import { useTranslation } from "react-i18next";

import SidebarBrand from "@/components/admin/sidebar-brand/SidebarBrand";
import SidebarNav from "@/components/admin/sidebar-nav/SidebarNav";
import SidebarSearch from "@/components/admin/sidebar-search/SidebarSearch";
import UserMenu from "@/components/admin/user-menu/UserMenu";

import { type SidebarProps } from "./Sidebar.types";
import { sidebar } from "./Sidebar.variants";

export default function Sidebar({
  sections,
  activeItemKey,
  counts,
  account,
  brandName,
  logoUrl,
  collapsed,
}: SidebarProps) {
  const { t } = useTranslation();
  const environment = import.meta.env.MODE;
  const subtitle = (["production", "development", "test"] as const).includes(
    environment as "production",
  )
    ? t(`shared.panelLayout.sidebar.environment.${environment as "production"}`)
    : undefined;

  return (
    <aside className={sidebar({ collapsed })}>
      <SidebarBrand
        name={brandName}
        subtitle={subtitle}
        logoUrl={logoUrl}
        collapsed={collapsed}
      />
      <SidebarSearch collapsed={collapsed} />
      <SidebarNav
        sections={sections}
        activeItemKey={activeItemKey}
        counts={counts}
        collapsed={collapsed}
      />
      <div className="flex items-center gap-2 border-t border-line pt-2.5">
        <UserMenu
          variant="sidebar"
          collapsed={collapsed}
          name={account.name}
          email={account.email}
          roleName={account.roleName}
          profileHref={account.profileHref}
          onSignOut={account.onSignOut}
        />
      </div>
    </aside>
  );
}
