import { useTranslation } from "react-i18next";

import Breadcrumbs from "@/components/admin/breadcrumbs/Breadcrumbs";
import { formatVersion } from "@/lib/formatVersion";

import { type TopbarProps } from "./Topbar.types";

export default function Topbar({
  breadcrumbs,
  leading,
  action,
  children,
}: TopbarProps) {
  const { t } = useTranslation();
  const appVersion = formatVersion(__APP_VERSION__);

  return (
    <header className="sticky top-0 z-30 flex h-12 shrink-0 items-center gap-2 border-b border-line bg-canvas/55 px-4 backdrop-blur-[18px] backdrop-saturate-150 transition-shadow duration-300 has-data-[bar-action=visible]:shadow-[0_10px_30px_-20px_rgb(0_0_0/0.8)] sm:px-5">
      {leading}
      <div className="min-w-0 flex-1">
        <Breadcrumbs items={breadcrumbs} />
      </div>
      <div className="flex items-center gap-2">
        <div
          data-bar-action={action?.visible ? "visible" : "hidden"}
          aria-hidden={!action?.visible}
          inert={!action?.visible}
          className="hidden translate-y-1.5 opacity-0 transition duration-300 ease-out data-[bar-action=visible]:translate-y-0 data-[bar-action=visible]:opacity-100 motion-reduce:transition-none sm:block"
        >
          {action?.node}
        </div>
        <span
          className="hidden h-6 items-center gap-[7px] rounded-full border border-line-strong px-2.5 font-mono text-[11.5px] leading-[normal] font-medium text-fg-muted sm:inline-flex"
          aria-label={t("shared.panelLayout.version", {
            version: appVersion,
          })}
        >
          <i className="live-dot" aria-hidden="true" />v{appVersion}
        </span>
        {children}
      </div>
    </header>
  );
}
