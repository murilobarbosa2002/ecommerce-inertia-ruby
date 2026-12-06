import { Lock, Search } from "lucide-react";
import { useTranslation } from "react-i18next";

import ErrorPage from "@/components/admin/error-page/ErrorPage";

export default function ErrorPageEntry() {
  const { t } = useTranslation();

  return (
    <div className="grid gap-4 p-4 lg:grid-cols-2">
      <ErrorPage
        code="404"
        icon={Search}
        title={t("admin.errors.notFound.title")}
        text={t("admin.errors.notFound.text")}
        suggestionsLabel={t("admin.errors.notFound.suggestions")}
        suggestions={[
          { label: t("shared.panelLayout.nav.dashboard"), href: "#" },
          { label: t("shared.panelLayout.nav.admins"), href: "#" },
        ]}
        primary={{ label: t("shared.errorPage.goToDashboard"), href: "#" }}
        secondary={{
          label: t("shared.errorPage.back"),
          onClick: () => undefined,
        }}
      />
      <ErrorPage
        code="403"
        icon={Lock}
        title={t("admin.errors.forbidden.title")}
        text={t("admin.errors.forbidden.text")}
        meta={{
          label: t("admin.errors.forbidden.permission"),
          value: "manage_roles",
        }}
        primary={{ label: t("shared.errorPage.goToDashboard"), href: "#" }}
        secondary={{
          label: t("shared.errorPage.back"),
          onClick: () => undefined,
        }}
      />
    </div>
  );
}
