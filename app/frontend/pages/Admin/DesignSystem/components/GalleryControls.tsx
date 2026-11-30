import { useTranslation } from "react-i18next";

import Card from "@/components/shared/card/Card";
import Checkbox from "@/components/shared/checkbox/Checkbox";
import Label from "@/components/shared/label/Label";
import ThemeToggle from "@/components/shared/theme-toggle/ThemeToggle";

interface GalleryControlsProps {
  reducedMotion: boolean;
  onReducedMotionChange: (value: boolean) => void;
}

export default function GalleryControls({
  reducedMotion,
  onReducedMotionChange,
}: GalleryControlsProps) {
  const { t } = useTranslation();

  return (
    <Card className="space-y-4">
      <h2 className="text-sm font-semibold text-fg">
        {t("admin.designSystem.controls.title")}
      </h2>

      <div className="flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-3">
          <span className="text-sm text-fg-muted">
            {t("admin.designSystem.controls.theme")}
          </span>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="gallery-reduced-motion"
            checked={reducedMotion}
            onCheckedChange={(checked) => {
              onReducedMotionChange(checked === true);
            }}
            aria-describedby="gallery-reduced-motion-hint"
          />
          <Label htmlFor="gallery-reduced-motion" className="mb-0">
            {t("admin.designSystem.controls.reducedMotion")}
          </Label>
        </div>
      </div>

      <p id="gallery-reduced-motion-hint" className="text-xs text-fg-subtle">
        {t("admin.designSystem.controls.reducedMotionHint")}
      </p>
    </Card>
  );
}
