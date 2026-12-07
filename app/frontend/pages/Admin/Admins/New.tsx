import { Head } from "@inertiajs/react";
import { useTranslation } from "react-i18next";

import PageHeader from "@/components/admin/page-header/PageHeader";
import withPanelLayout from "@/components/admin/panel-layout/withPanelLayout";
import Badge from "@/components/shared/badge/Badge";
import Reveal from "@/components/motion/Reveal";
import Link from "@/components/shared/link/Link";
import { admin_admins_path } from "@/routes";

import AdminsNewForm from "./components/AdminsNewForm";
import { type AdminsNewProps } from "./New.types";

export default function AdminsNew({ roles, draft }: AdminsNewProps) {
  const { t } = useTranslation();

  return (
    <>
      <Head title={t("admin.admins.new.title")} />

      <PageHeader
        variant="form"
        backHref={admin_admins_path()}
        eyebrow={{ section: t("shared.panelLayout.sections.administration") }}
        title={t("admin.admins.new.title")}
        description={t("admin.admins.new.description")}
        badge={
          draft ? (
            <Badge tone="warning">{t("admin.admins.draft.badge")}</Badge>
          ) : null
        }
      />

      <Reveal direction="up" duration={0.4}>
        <AdminsNewForm roles={roles} draft={draft} />
      </Reveal>

      <p className="mt-6 text-sm">
        <Link href={admin_admins_path()}>
          {t("admin.admins.new.backToList")}
        </Link>
      </p>
    </>
  );
}

AdminsNew.layout = withPanelLayout("admin.admins.new.title");
