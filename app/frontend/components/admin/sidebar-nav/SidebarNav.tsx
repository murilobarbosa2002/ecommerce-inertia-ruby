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
      className="relative flex min-h-0 flex-1 flex-col gap-0.5 overflow-x-hidden overflow-y-auto"
    >
      <span
        ref={pillRef}
        aria-hidden="true"
        data-sidebar-pill=""
        className="pointer-events-none sidebar-pill absolute top-0 left-0 rounded-control opacity-0 data-[ready=true]:transition-[transform,width,height,opacity] data-[ready=true]:duration-450 data-[ready=true]:ease-[cubic-bezier(0.3,1.35,0.5,1)] motion-reduce:transition-none"
      />
      {sections.map((section) => (
        <div key={section.key} className="flex flex-col gap-0.5">
          {collapsed ? (
            <div className="mx-1.5 my-2.5 h-px bg-line" aria-hidden="true" />
          ) : (
            <p className="px-2 pt-3.5 pb-1.5 font-mono text-[11px] leading-[normal] font-medium tracking-[0.06em] whitespace-nowrap text-fg-subtle uppercase">
              {t(section.labelKey)}
            </p>
          )}
          <ul className="flex flex-col gap-0.5">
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
