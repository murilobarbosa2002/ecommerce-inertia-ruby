import { Link } from "@inertiajs/react";

import IconNudge from "@/components/motion/IconNudge";
import Tooltip from "@/components/shared/tooltip/Tooltip";

import { type SidebarItemProps } from "./SidebarItem.types";
import { sidebarItem, sidebarItemCount } from "./SidebarItem.variants";

export default function SidebarItem({
  icon: Icon,
  label,
  href,
  active,
  collapsed = false,
  count,
  onNavigate,
}: SidebarItemProps) {
  const link = (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={sidebarItem({ active, collapsed })}
    >
      <IconNudge selected={active}>
        <Icon className="size-[17px]" aria-hidden="true" />
      </IconNudge>
      {collapsed ? (
        <span className="sr-only">{label}</span>
      ) : (
        <>
          <span>{label}</span>
          {count !== undefined && (
            <span data-sidebar-count="" className={sidebarItemCount()}>
              {count}
            </span>
          )}
        </>
      )}
    </Link>
  );

  return (
    <Tooltip content={collapsed ? label : null} side="right">
      {link}
    </Tooltip>
  );
}
