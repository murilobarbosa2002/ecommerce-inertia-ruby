import { Head } from "@inertiajs/react";
import { type ParseKeys } from "i18next";
import { PanelLeft } from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import CommandPaletteProvider from "@/components/admin/command-palette/CommandPaletteProvider";
import KeyboardShortcuts from "@/components/admin/keyboard-shortcuts/KeyboardShortcuts";
import MobileNav from "@/components/admin/mobile-nav/MobileNav";
import SceneBackground from "@/components/admin/scene-background/SceneBackground";
import Sidebar from "@/components/admin/sidebar/Sidebar";
import Topbar from "@/components/admin/topbar/Topbar";
import UserMenu from "@/components/admin/user-menu/UserMenu";
import CustomCursor from "@/components/motion/CustomCursor";
import PageTransition from "@/components/motion/PageTransition";
import Button from "@/components/shared/button/Button";
import Link from "@/components/shared/link/Link";
import SkipLink from "@/components/shared/skip-link/SkipLink";
import ThemeToggle from "@/components/shared/theme-toggle/ThemeToggle";
import Toast, { ToastProvider } from "@/components/shared/toast/Toast";
import { admin_profile_path, new_admin_two_factor_path } from "@/routes";

import { BarActionContext, type BarActionState } from "./BarActionContext";
import usePanelLayout from "./usePanelLayout";

const MAIN_CONTENT_ID = "main-content";

export default function PanelLayout({
  titleKey,
  children,
}: {
  titleKey: ParseKeys;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const title = t(titleKey);
  const { mainRef, pageKey, sidebar, navigation, brand, account, toasts } =
    usePanelLayout(title);

  const [barAction, setBarAction] = useState<BarActionState>({
    node: null,
    visible: false,
  });
  const barActionValue = useMemo(() => ({ setBarAction }), []);

  return (
    <ToastProvider>
      <CommandPaletteProvider>
        <SceneBackground />
        <CustomCursor />
        <KeyboardShortcuts />
        <div className="relative z-10 min-h-screen text-fg lg:flex">
          <Head title={title} />
          <SkipLink targetId={MAIN_CONTENT_ID} />

          <Sidebar
            sections={navigation.sections}
            activeItemKey={navigation.activeItemKey}
            counts={navigation.counts}
            account={{
              name: account.name,
              email: account.email,
              roleName: account.roleName,
              profileHref: admin_profile_path(),
              onSignOut: account.signOut,
            }}
            brandName={brand.name}
            logoUrl={brand.logoUrl}
            collapsed={sidebar.collapsed}
          />

          <div className="flex min-w-0 flex-1 flex-col">
            <Topbar
              breadcrumbs={navigation.breadcrumbs}
              action={barAction}
              leading={
                <>
                  <Button
                    type="button"
                    intent="ghost"
                    size="icon"
                    aria-label={
                      sidebar.collapsed
                        ? t("shared.panelLayout.sidebar.expand")
                        : t("shared.panelLayout.sidebar.collapse")
                    }
                    aria-expanded={!sidebar.collapsed}
                    onClick={sidebar.toggleCollapsed}
                    className="hidden lg:inline-flex"
                  >
                    <PanelLeft className="size-[17px]" aria-hidden="true" />
                  </Button>
                  <MobileNav
                    sections={navigation.sections}
                    activeItemKey={navigation.activeItemKey}
                    brandName={brand.name}
                    logoUrl={brand.logoUrl}
                  />
                </>
              }
            >
              <ThemeToggle />
              <div className="lg:hidden">
                <UserMenu
                  name={account.name}
                  email={account.email}
                  roleName={account.roleName}
                  profileHref={admin_profile_path()}
                  onSignOut={account.signOut}
                />
              </div>
            </Topbar>

            <BarActionContext.Provider value={barActionValue}>
              <main
                id={MAIN_CONTENT_ID}
                ref={mainRef}
                tabIndex={-1}
                className="mx-auto w-full max-w-[1280px] flex-1 px-4 pt-6 pb-12 outline-none sm:px-7"
              >
                <PageTransition pageKey={pageKey}>{children}</PageTransition>
              </main>
            </BarActionContext.Provider>
          </div>

          <Toast
            tone="notice"
            open={toasts.notice.message !== null}
            onOpenChange={toasts.notice.onOpenChange}
          >
            {toasts.notice.message}
          </Toast>
          <Toast
            tone="alert"
            open={toasts.alert.message !== null}
            onOpenChange={toasts.alert.onOpenChange}
          >
            {toasts.alert.message}
          </Toast>

          <Toast
            tone="alert"
            open={toasts.twoFactor.open}
            onOpenChange={toasts.twoFactor.onOpenChange}
          >
            <p className="font-medium">
              {t("shared.panelLayout.twoFactorRequiredTitle")}
            </p>
            <p>{t("shared.panelLayout.twoFactorRequiredDescription")}</p>
            <Link
              href={new_admin_two_factor_path()}
              className="font-medium underline"
            >
              {t("shared.panelLayout.twoFactorRequiredButton")}
            </Link>
          </Toast>
        </div>
      </CommandPaletteProvider>
    </ToastProvider>
  );
}
