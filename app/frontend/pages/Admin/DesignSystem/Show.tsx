import { Head } from "@inertiajs/react";
import { lazy, Suspense } from "react";
import { useTranslation } from "react-i18next";

import PageHeader from "@/components/admin/page-header/PageHeader";
import withPanelLayout from "@/components/admin/panel-layout/withPanelLayout";
import Skeleton from "@/components/shared/skeleton/Skeleton";

const DesignSystemGallery = lazy(
  () => import("./components/DesignSystemGallery"),
);

export default function DesignSystemShow() {
  const { t } = useTranslation();

  return (
    <>
      <Head title={t("admin.designSystem.title")} />

      <PageHeader
        title={t("admin.designSystem.title")}
        description={t("admin.designSystem.description")}
      />

      <Suspense
        fallback={
          <div
            role="status"
            aria-busy="true"
            aria-label={t("admin.designSystem.loading")}
          >
            <Skeleton className="h-64 w-full" />
          </div>
        }
      >
        <DesignSystemGallery />
      </Suspense>
    </>
  );
}

DesignSystemShow.layout = withPanelLayout("admin.designSystem.title");
