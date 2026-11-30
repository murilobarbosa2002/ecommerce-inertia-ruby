import { useTranslation } from "react-i18next";

import NavigationProgressBar from "@/components/admin/navigation-progress/NavigationProgressBar";
import useNavigationProgress from "@/components/admin/navigation-progress/useNavigationProgress";
import Button from "@/components/shared/button/Button";

import GalleryExample from "../../components/GalleryExample";

export default function ProgressBarEntry() {
  const { t } = useTranslation();
  const { state, start, finish } = useNavigationProgress();

  return (
    <div className="space-y-4">
      <GalleryExample label={t("admin.designSystem.sections.states")}>
        <Button intent="secondary" onClick={start}>
          {t("admin.designSystem.demo.simulateStart")}
        </Button>
        <Button intent="secondary" onClick={finish}>
          {t("admin.designSystem.demo.simulateFinish")}
        </Button>
      </GalleryExample>
      <div className="relative h-16 overflow-hidden rounded-card border border-line bg-surface-muted">
        <NavigationProgressBar {...state} placement="container" />
      </div>
    </div>
  );
}
