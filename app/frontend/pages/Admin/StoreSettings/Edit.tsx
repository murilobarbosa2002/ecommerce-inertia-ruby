import { Store } from "lucide-react";
import { Head } from "@inertiajs/react";
import { useTranslation } from "react-i18next";

import withPanelLayout from "@/components/admin/panel-layout/withPanelLayout";
import PageHeader from "@/components/admin/page-header/PageHeader";
import Reveal from "@/components/motion/Reveal";
import Card from "@/components/shared/card/Card";

import StoreSettingsEditForm from "./components/StoreSettingsEditForm";
import { type StoreSettingsEditProps } from "./Edit.types";

export default function StoreSettingsEdit({
  name,
  logo_url,
}: StoreSettingsEditProps) {
  const { t } = useTranslation();

  return (
    <>
      <Head title={t("admin.storeSettings.edit.title")} />

      <PageHeader
        icon={Store}
        eyebrow={{
          section: t("shared.panelLayout.sections.administration"),
          context: t("shared.pageHeader.requires", {
            permission: "manage_store_settings",
          }),
        }}
        title={t("admin.storeSettings.edit.title")}
        description={t("admin.storeSettings.edit.description")}
      />

      <Reveal direction="up" duration={0.4}>
        <Card>
          <StoreSettingsEditForm name={name} logo_url={logo_url} />
        </Card>
      </Reveal>
    </>
  );
}

StoreSettingsEdit.layout = withPanelLayout("admin.storeSettings.edit.title");
