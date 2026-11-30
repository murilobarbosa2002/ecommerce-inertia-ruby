import { MotionConfig } from "motion/react";
import { useTranslation } from "react-i18next";

import GalleryControls from "./GalleryControls";
import GalleryEntry from "./GalleryEntry";
import GalleryNav from "./GalleryNav";
import useDesignSystemGallery from "./useDesignSystemGallery";

export default function DesignSystemGallery() {
  const { t } = useTranslation();
  const { reducedMotion, setReducedMotion, groups } = useDesignSystemGallery();

  return (
    <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
      <div className="grid gap-8 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <GalleryNav groups={groups} />

        <div className="min-w-0 space-y-10">
          <GalleryControls
            reducedMotion={reducedMotion}
            onReducedMotionChange={setReducedMotion}
          />

          {groups.map(({ group, entries }) => (
            <section
              key={group}
              id={`group-${group}`}
              aria-labelledby={`group-${group}-title`}
              className="space-y-6"
            >
              <h2
                id={`group-${group}-title`}
                className="text-lg font-semibold text-fg"
              >
                {t(`admin.designSystem.groups.${group}`)}
              </h2>

              {entries.map((entry) => (
                <GalleryEntry key={entry.id} entry={entry} />
              ))}
            </section>
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}
