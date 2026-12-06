import { Head } from "@inertiajs/react";
import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";

import ErrorPage from "@/components/admin/error-page/ErrorPage";
import withPanelLayout from "@/components/admin/panel-layout/withPanelLayout";
import useErrorSuggestions from "@/hooks/useErrorSuggestions";
import useGoBack from "@/hooks/useGoBack";
import { root_path } from "@/routes";

export default function ErrorsNotFound() {
  const { t } = useTranslation();
  const suggestions = useErrorSuggestions();
  const goBack = useGoBack();

  return (
    <>
      <Head title={t("admin.errors.notFound.title")} />

      <ErrorPage
        code="404"
        icon={Search}
        title={t("admin.errors.notFound.title")}
        text={t("admin.errors.notFound.text")}
        suggestionsLabel={t("admin.errors.notFound.suggestions")}
        suggestions={suggestions}
        primary={{
          label: t("shared.errorPage.goToDashboard"),
          href: root_path(),
        }}
        secondary={{ label: t("shared.errorPage.back"), onClick: goBack }}
      />
    </>
  );
}

ErrorsNotFound.layout = withPanelLayout("admin.errors.notFound.title");
