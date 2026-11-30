import { useTranslation } from "react-i18next";

import GalleryExample from "../../components/GalleryExample";
import GalleryVariant from "../../components/GalleryVariant";

export default function RadiiShadowsEntry() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <GalleryExample label={t("admin.designSystem.radiiShadows.radii")}>
        <GalleryVariant name="rounded-control">
          <div className="size-16 rounded-control border border-line-strong bg-surface-muted" />
        </GalleryVariant>
        <GalleryVariant name="rounded-card">
          <div className="size-16 rounded-card border border-line-strong bg-surface-muted" />
        </GalleryVariant>
        <GalleryVariant name="rounded-popover">
          <div className="size-16 rounded-popover border border-line-strong bg-surface-muted" />
        </GalleryVariant>
        <GalleryVariant name="rounded-modal">
          <div className="size-16 rounded-modal border border-line-strong bg-surface-muted" />
        </GalleryVariant>
        <GalleryVariant name="rounded-auth">
          <div className="size-16 rounded-auth border border-line-strong bg-surface-muted" />
        </GalleryVariant>
        <GalleryVariant name="rounded-tile">
          <div className="size-16 rounded-tile border border-line-strong bg-surface-muted" />
        </GalleryVariant>
      </GalleryExample>

      <GalleryExample label={t("admin.designSystem.radiiShadows.shadows")}>
        <GalleryVariant name="shadow-card">
          <div className="h-16 w-32 rounded-card bg-surface shadow-card" />
        </GalleryVariant>
        <GalleryVariant name="shadow-popover">
          <div className="h-16 w-32 rounded-card bg-surface shadow-popover" />
        </GalleryVariant>
      </GalleryExample>
    </div>
  );
}
