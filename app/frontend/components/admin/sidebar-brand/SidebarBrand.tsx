import { useState } from "react";

import { type SidebarBrandProps } from "./SidebarBrand.types";
import { sidebarBrand } from "./SidebarBrand.variants";

export default function SidebarBrand({
  name,
  subtitle,
  logoUrl,
  collapsed = false,
  bordered = false,
}: SidebarBrandProps) {
  const slots = sidebarBrand({ collapsed, bordered });
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const showLogo = logoUrl !== null && failedUrl !== logoUrl;

  return (
    <div className={slots.root()}>
      <span className={slots.mark()}>
        {showLogo ? (
          <img
            src={logoUrl}
            alt=""
            className="size-full object-cover"
            onError={() => {
              setFailedUrl(logoUrl);
            }}
          />
        ) : (
          <span aria-hidden="true">{name.trim().charAt(0).toUpperCase()}</span>
        )}
      </span>
      {collapsed ? <span className="sr-only">{name}</span> : null}
      {!collapsed && (
        <span className="min-w-0 flex-1">
          <span className={slots.name()}>{name}</span>
          {subtitle ? (
            <span className={slots.subtitle()}>{subtitle}</span>
          ) : null}
        </span>
      )}
    </div>
  );
}
