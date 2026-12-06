import { Head } from "@inertiajs/react";
import { TimerOff } from "lucide-react";
import { useTranslation } from "react-i18next";

import ErrorPage from "@/components/admin/error-page/ErrorPage";
import ErrorScreen from "@/components/admin/error-screen/ErrorScreen";
import { new_admin_session_path } from "@/routes";

export default function ErrorsSessionExpired() {
  const { t } = useTranslation();

  return (
    <ErrorScreen>
      <Head title={t("admin.errors.sessionExpired.title")} />

      <ErrorPage
        code="419"
        icon={TimerOff}
        title={t("admin.errors.sessionExpired.title")}
        text={t("admin.errors.sessionExpired.text")}
        primary={{
          label: t("admin.errors.sessionExpired.signIn"),
          href: new_admin_session_path(),
        }}
      />
    </ErrorScreen>
  );
}
