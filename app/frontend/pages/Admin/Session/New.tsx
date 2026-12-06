import { Head } from "@inertiajs/react";
import { ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";

import AuthLayout from "@/components/admin/auth-layout/AuthLayout";
import Link from "@/components/shared/link/Link";
import { new_admin_password_path } from "@/routes";

import SessionNewForm from "./components/SessionNewForm";

export default function SessionNew() {
  const { t } = useTranslation();

  return (
    <AuthLayout
      icon={ShieldCheck}
      title={t("admin.session.new.title")}
      description={t("admin.session.new.description")}
    >
      <Head title={t("admin.session.new.title")} />

      <SessionNewForm />

      <p className="mt-4 text-center text-sm">
        <Link href={new_admin_password_path()}>
          {t("admin.session.new.forgotPassword")}
        </Link>
      </p>
    </AuthLayout>
  );
}
