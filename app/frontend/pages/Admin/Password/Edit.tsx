import { Head } from "@inertiajs/react";
import { Lock } from "lucide-react";
import { useTranslation } from "react-i18next";

import AuthLayout from "@/components/admin/auth-layout/AuthLayout";

import PasswordEditForm from "./components/PasswordEditForm";
import { type PasswordEditProps } from "./Edit.types";

export default function PasswordEdit({ token }: PasswordEditProps) {
  const { t } = useTranslation();

  return (
    <AuthLayout
      icon={Lock}
      title={t("admin.password.edit.title")}
      description={t("admin.password.edit.description")}
    >
      <Head title={t("admin.password.edit.title")} />

      <PasswordEditForm token={token} />
    </AuthLayout>
  );
}
