import { Head } from "@inertiajs/react";
import { useTranslation } from "react-i18next";

import PageHeader from "@/components/admin/page-header/PageHeader";
import withPanelLayout from "@/components/admin/panel-layout/withPanelLayout";
import Badge from "@/components/shared/badge/Badge";
import Reveal from "@/components/motion/Reveal";
import Link from "@/components/shared/link/Link";
import { admin_admins_path } from "@/routes";

import AdminsEditForm from "./components/AdminsEditForm";
import AdminSecurity from "./components/AdminSecurity";
import { type AdminsEditProps } from "./Edit.types";

export default function AdminsEdit({ admin, roles, draft }: AdminsEditProps) {
  const { t } = useTranslation();

  return (
    <>
      <Head title={t("admin.admins.edit.title")} />

      <PageHeader
        variant="form"
        backHref={admin_admins_path()}
        eyebrow={{
          section: t("shared.panelLayout.sections.administration"),
          meta: (
            <span className="truncate font-mono normal-case">
              {admin.email_address}
            </span>
          ),
        }}
        title={t("admin.admins.edit.title")}
        badge={
          draft ? (
            <Badge tone="warning">{t("admin.admins.draft.badge")}</Badge>
          ) : null
        }
        description={
          admin.is_self
            ? `${admin.first_name} ${admin.last_name} · ${t("admin.admins.edit.selfNote")}`
            : `${admin.first_name} ${admin.last_name}`
        }
      />

      <Reveal direction="up" duration={0.4}>
        <div className="space-y-4">
          <AdminsEditForm admin={admin} roles={roles} draft={draft} />
          <AdminSecurity admin={admin} />
        </div>
      </Reveal>

      <p className="mt-6 text-sm">
        <Link href={admin_admins_path()}>
          {t("admin.admins.edit.backToList")}
        </Link>
      </p>
    </>
  );
}

AdminsEdit.layout = withPanelLayout("admin.admins.edit.title");
