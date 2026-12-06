import { Lock, Search, ServerCrash } from "lucide-react";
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
      <ErrorPage
        code="500"
        icon={ServerCrash}
        title={t("admin.errors.internalServerError.title")}
        text={t("admin.errors.internalServerError.text")}
        meta={{
          label: t("admin.errors.internalServerError.code"),
          value: "b1946ac9-2cc1-4f7e-9d3a-6f0c1d2e3a4b",
          copy: {
            label: t("admin.errors.internalServerError.copy"),
            copiedLabel: t("admin.errors.internalServerError.copied"),
          },
        }}
        primary={{
          label: t("admin.errors.internalServerError.retry"),
          onClick: () => undefined,
        }}
        secondary={{
          label: t("shared.errorPage.goToDashboard"),
          href: "#",
        }}
      />
    </div>
  );
}
