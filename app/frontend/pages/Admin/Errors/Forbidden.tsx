import { Head } from "@inertiajs/react";
import { Lock } from "lucide-react";
import { useTranslation } from "react-i18next";

import ErrorPage from "@/components/admin/error-page/ErrorPage";
import withPanelLayout from "@/components/admin/panel-layout/withPanelLayout";
import useGoBack from "@/hooks/useGoBack";
import { root_path } from "@/routes";

import { type ErrorsForbiddenProps } from "./Forbidden.types";

export default function ErrorsForbidden({ permission }: ErrorsForbiddenProps) {
  const { t } = useTranslation();
  const goBack = useGoBack();

  return (
    <>
      <Head title={t("admin.errors.forbidden.title")} />

      <ErrorPage
        code="403"
        icon={Lock}
        title={t("admin.errors.forbidden.title")}
        text={t("admin.errors.forbidden.text")}
        meta={{
          label: t("admin.errors.forbidden.permission"),
          value: permission,
        }}
        primary={{
          label: t("shared.errorPage.goToDashboard"),
          href: root_path(),
        }}
        secondary={{ label: t("shared.errorPage.back"), onClick: goBack }}
      />
    </>
  );
}

ErrorsForbidden.layout = withPanelLayout("admin.errors.forbidden.title");
