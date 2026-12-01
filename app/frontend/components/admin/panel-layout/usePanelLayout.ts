import { router, usePage } from "@inertiajs/react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import adminNavigation from "@/config/adminNavigation";
import useFocusOnPageChange from "@/hooks/useFocusOnPageChange";
import useSidebarState from "@/hooks/useSidebarState";
import filterNavigation from "@/lib/navigation/filterNavigation";
import findActiveNavItem from "@/lib/navigation/findActiveNavItem";
import { admin_session_path } from "@/routes";
import { type FlashData, type SharedProps } from "@/types";

const TWO_FACTOR_SETUP_PAGES = [
  "Admin/TwoFactor/New",
  "Admin/TwoFactor/RecoveryCodes",
];

// Toast de flash: mostra o notice/alert novo que chega em usePage().flash e
// some ao fechar. Compara com o último visto no corpo do componente (não em
// useEffect) — padrão de "ajustar estado quando a prop muda" exigido pelo
// eslint-plugin-react-hooks do projeto (docs/contributing/frontend-conventions.md).
function useFlashToast(message: string | undefined) {
  const [visible, setVisible] = useState<string | null>(null);
  const [lastSeen, setLastSeen] = useState<string | undefined>(undefined);

  if (message && message !== lastSeen) {
    setLastSeen(message);
    setVisible(message);
  }

  return {
    message: visible,
    onOpenChange: (open: boolean) => {
      if (!open) setVisible(null);
    },
  };
}

// O PanelLayout remonta a cada troca de página (cada página renderiza o
// próprio layout), então todo estado daqui volta ao inicial ao navegar — o
// aviso de 2FA dispensado reaparece na página seguinte sem nenhum reset
// explícito.
export default function usePanelLayout(title: string) {
  const { t } = useTranslation();
  const {
    props: pageProps,
    flash,
    component,
    url,
  } = usePage<SharedProps>() as {
    props: SharedProps;
    flash?: FlashData;
    component: string;
    url?: string;
  };
  const {
    current_admin_permissions,
    current_admin_two_factor_enabled,
    current_admin,
    store,
    nav_counts,
  } = pageProps;

  const { collapsed, toggleCollapsed } = useSidebarState();
  const mainRef = useRef<HTMLElement>(null);
  useFocusOnPageChange(mainRef);

  const noticeToast = useFlashToast(flash?.notice);
  const alertToast = useFlashToast(flash?.alert);

  const [twoFactorToastDismissed, setTwoFactorToastDismissed] = useState(false);
  const twoFactorToastOpen =
    !current_admin_two_factor_enabled &&
    !TWO_FACTOR_SETUP_PAGES.includes(component) &&
    !twoFactorToastDismissed;

  const sections = filterNavigation(adminNavigation, current_admin_permissions);
  const active = findActiveNavItem(sections, url ?? "");

  return {
    mainRef,
    sidebar: { collapsed, toggleCollapsed },
    navigation: {
      sections,
      counts: nav_counts ?? {},
      activeItemKey: active?.item.key ?? null,
      breadcrumbs: active
        ? [t(active.section.labelKey), t(active.item.labelKey)]
        : [title],
    },
    brand: {
      name: store?.name ?? t("shared.panelLayout.brand"),
      logoUrl: store?.logo_url ?? null,
    },
    account: {
      name: current_admin
        ? `${current_admin.first_name} ${current_admin.last_name}`
        : "",
      email: current_admin?.email_address ?? "",
      roleName: current_admin?.role_name ?? "",
      signOut: () => {
        router.delete(admin_session_path());
      },
    },
    toasts: {
      notice: noticeToast,
      alert: alertToast,
      twoFactor: {
        open: twoFactorToastOpen,
        onOpenChange: (open: boolean) => {
          if (!open) setTwoFactorToastDismissed(true);
        },
      },
    },
  };
}
