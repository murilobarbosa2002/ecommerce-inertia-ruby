import { Head } from "@inertiajs/react";
import { ServerCrash } from "lucide-react";
import { useTranslation } from "react-i18next";

import ErrorPage from "@/components/admin/error-page/ErrorPage";
import ErrorScreen from "@/components/admin/error-screen/ErrorScreen";
import useReload from "@/hooks/useReload";
import { root_path } from "@/routes";

import { type ErrorsInternalServerErrorProps } from "./InternalServerError.types";

export default function ErrorsInternalServerError({
  request_id,
}: ErrorsInternalServerErrorProps) {
  const { t } = useTranslation();
  const reload = useReload();

  return (
    <ErrorScreen>
      <Head title={t("admin.errors.internalServerError.title")} />

      <ErrorPage
        code="500"
        icon={ServerCrash}
        title={t("admin.errors.internalServerError.title")}
        text={t("admin.errors.internalServerError.text")}
        meta={{
          label: t("admin.errors.internalServerError.code"),
          value: request_id,
          copy: {
            label: t("admin.errors.internalServerError.copy"),
            copiedLabel: t("admin.errors.internalServerError.copied"),
          },
        }}
        primary={{
          label: t("admin.errors.internalServerError.retry"),
          onClick: reload,
        }}
        secondary={{
          label: t("shared.errorPage.goToDashboard"),
          href: root_path(),
        }}
      />
    </ErrorScreen>
  );
}
