import { useRef } from "react";
import { useTranslation } from "react-i18next";

import SidebarItem from "@/components/admin/sidebar-item/SidebarItem";
import useSlidingIndicator from "@/hooks/useSlidingIndicator";

import { type SidebarNavProps } from "./SidebarNav.types";

export default function SidebarNav({
  sections,
  activeItemKey,
  collapsed = false,
  counts = {},
  onNavigate,
}: SidebarNavProps) {
  const { t } = useTranslation();
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  useSlidingIndicator(navRef, pillRef, '[aria-current="page"]', {
    matchHeight: true,
  });

  return (
    <nav
      ref={navRef}
      aria-label={t("shared.panelLayout.sidebar.navLabel")}
      className="relative flex-1 space-y-6 overflow-x-hidden overflow-y-auto px-3 py-4"
    >
      <span
        ref={pillRef}
        aria-hidden="true"
        data-sidebar-pill=""
        className="pointer-events-none sidebar-pill absolute top-0 left-0 rounded-control opacity-0 data-[ready=true]:transition-[transform,width,height,opacity] data-[ready=true]:duration-450 data-[ready=true]:ease-[cubic-bezier(0.3,1.35,0.5,1)] motion-reduce:transition-none"
      />
      {sections.map((section) => (
        <div key={section.key}>
          {collapsed ? (
            <div className="mx-auto mb-2 h-px w-6 bg-line" aria-hidden="true" />
          ) : (
            <p className="mb-2 px-3 font-mono text-xs font-medium tracking-wider text-fg-subtle uppercase">
              {t(section.labelKey)}
            </p>
          )}
          <ul className="space-y-0.5">
            {section.items.map((item) => (
              <li key={item.key}>
                <SidebarItem
                  icon={item.icon}
                  label={t(item.labelKey)}
                  href={item.href()}
                  active={item.key === activeItemKey}
                  collapsed={collapsed}
                  count={item.countKey ? counts[item.countKey] : undefined}
                  onNavigate={onNavigate}
                />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
