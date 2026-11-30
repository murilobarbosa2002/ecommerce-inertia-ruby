import { useTranslation } from "react-i18next";

import GalleryExample from "../../components/GalleryExample";

export default function TypographyEntry() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <GalleryExample label={t("admin.designSystem.typography.families")}>
        <div className="space-y-1">
          <p className="font-sans text-base text-fg">
            {t("admin.designSystem.demo.longSample")}
          </p>
          <p className="font-mono text-xs text-fg-subtle">
            {t("admin.designSystem.typography.sans")}
          </p>
        </div>
        <div className="space-y-1">
          <p className="font-mono text-base text-fg">
            {t("admin.designSystem.demo.numbers")} req_4cca104de8
          </p>
          <p className="font-mono text-xs text-fg-subtle">
            {t("admin.designSystem.typography.mono")}
          </p>
        </div>
      </GalleryExample>

      <GalleryExample label={t("admin.designSystem.typography.scale")}>
        <div className="w-full space-y-2">
          <p className="text-xs text-fg">
            text-xs · {t("admin.designSystem.demo.sample")}
          </p>
          <p className="text-sm text-fg">
            text-sm · {t("admin.designSystem.demo.sample")}
          </p>
          <p className="text-base text-fg">
            text-base · {t("admin.designSystem.demo.sample")}
          </p>
          <p className="text-lg text-fg">
            text-lg · {t("admin.designSystem.demo.sample")}
          </p>
          <p className="text-xl text-fg">
            text-xl · {t("admin.designSystem.demo.sample")}
          </p>
          <p className="text-2xl text-fg">
            text-2xl · {t("admin.designSystem.demo.sample")}
          </p>
        </div>
      </GalleryExample>

      <GalleryExample label={t("admin.designSystem.typography.weights")}>
        <p className="text-sm font-normal text-fg">
          font-normal · {t("admin.designSystem.demo.sample")}
        </p>
        <p className="text-sm font-medium text-fg">
          font-medium · {t("admin.designSystem.demo.sample")}
        </p>
        <p className="text-sm font-semibold text-fg">
          font-semibold · {t("admin.designSystem.demo.sample")}
        </p>
        <p className="text-sm font-bold text-fg">
          font-bold · {t("admin.designSystem.demo.sample")}
        </p>
      </GalleryExample>

      <GalleryExample label={t("admin.designSystem.typography.tabular")}>
        <div className="space-y-1">
          <p className="font-mono text-lg text-fg tabular-nums">1111111111</p>
          <p className="font-mono text-lg text-fg tabular-nums">
            {t("admin.designSystem.demo.numbers")}
          </p>
          <p className="font-mono text-xs text-fg-subtle">tabular-nums</p>
        </div>
        <div className="space-y-1">
          <p className="font-sans text-lg text-fg proportional-nums">
            1111111111
          </p>
          <p className="font-sans text-lg text-fg proportional-nums">
            {t("admin.designSystem.demo.numbers")}
          </p>
          <p className="font-mono text-xs text-fg-subtle">
            {t("admin.designSystem.typography.proportional")}
          </p>
        </div>
      </GalleryExample>
    </div>
  );
}
