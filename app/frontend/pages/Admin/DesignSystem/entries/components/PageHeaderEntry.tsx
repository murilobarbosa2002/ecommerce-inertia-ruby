import { History, LayoutDashboard, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

import PageHeader from "@/components/admin/page-header/PageHeader";
import Badge from "@/components/shared/badge/Badge";
import Button from "@/components/shared/button/Button";
import { Tabs, TabsList, TabsTrigger } from "@/components/shared/tabs/Tabs";

import GalleryExample from "../../components/GalleryExample";

export default function PageHeaderEntry() {
  const { t } = useTranslation();
  const section = t("shared.panelLayout.sections.administration");

  return (
    <div className="space-y-6">
      <GalleryExample label={t("admin.designSystem.pageHeader.hero")}>
        <div className="w-full">
          <PageHeader
            variant="hero"
            icon={LayoutDashboard}
            eyebrow={{ section: t("shared.panelLayout.sections.general") }}
            title={t("admin.designSystem.demo.headerHeroTitle")}
            description={t("admin.designSystem.demo.headerHeroDescription")}
          />
        </div>
      </GalleryExample>

      <GalleryExample label={t("admin.designSystem.pageHeader.list")}>
        <div className="w-full">
          <PageHeader
            icon={Users}
            eyebrow={{
              section,
              context: t("shared.pageHeader.requires", {
                permission: "manage_admins",
              }),
            }}
            title={t("admin.designSystem.demo.headerListTitle")}
            description={t("admin.designSystem.demo.headerListDescription")}
            action={
              <Button size="sm">{t("admin.designSystem.demo.add")}</Button>
            }
            metrics={[
              { value: 2, label: t("admin.designSystem.demo.metricTotal") },
              {
                value: 2,
                label: t("admin.designSystem.demo.metricProtected"),
                live: true,
              },
              { value: 0, label: t("admin.designSystem.demo.metricBlocked") },
            ]}
            tabs={
              <Tabs defaultValue="all">
                <TabsList>
                  <TabsTrigger value="all" count={2}>
                    {t("admin.designSystem.demo.tabOne")}
                  </TabsTrigger>
                  <TabsTrigger value="active" count={2}>
                    {t("admin.designSystem.demo.tabTwo")}
                  </TabsTrigger>
                  <TabsTrigger value="blocked" count={0}>
                    {t("admin.designSystem.demo.tabThree")}
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            }
          />
        </div>
      </GalleryExample>

      <GalleryExample label={t("admin.designSystem.pageHeader.form")}>
        <div className="w-full">
          <PageHeader
            variant="form"
            backHref="#"
            eyebrow={{ section }}
            title={t("admin.designSystem.demo.headerFormTitle")}
            badge={
              <Badge tone="warning">{t("admin.designSystem.demo.draft")}</Badge>
            }
          />
        </div>
      </GalleryExample>

      <GalleryExample label={t("admin.designSystem.pageHeader.minimal")}>
        <div className="w-full">
          <PageHeader
            icon={History}
            title={t("admin.designSystem.demo.headerListTitle")}
          />
        </div>
      </GalleryExample>
    </div>
  );
}
