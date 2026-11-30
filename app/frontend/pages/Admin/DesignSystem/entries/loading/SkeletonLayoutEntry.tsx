import { useState } from "react";
import { useTranslation } from "react-i18next";

import Button from "@/components/shared/button/Button";
import Card from "@/components/shared/card/Card";
import Skeleton from "@/components/shared/skeleton/Skeleton";

import GalleryExample from "../../components/GalleryExample";

const STATS = [1, 2, 3];

export default function SkeletonLayoutEntry() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);

  return (
    <div className="space-y-4">
      <GalleryExample label={t("admin.designSystem.sections.states")}>
        <Button
          intent="secondary"
          onClick={() => {
            setLoading((current) => !current);
          }}
        >
          {t("admin.designSystem.demo.toggleLoading")}
        </Button>
      </GalleryExample>
      <div aria-busy={loading} className="grid gap-3 sm:grid-cols-3">
        {STATS.map((stat) => (
          <Card key={stat} className="space-y-3 p-4">
            {loading ? (
              <>
                <Skeleton className="h-3 w-2/5" />
                <Skeleton className="h-7 w-1/3" />
                <Skeleton className="h-2.5 w-1/2" />
              </>
            ) : (
              <>
                <p className="text-xs text-fg-muted">
                  {t("admin.designSystem.demo.cardTitle")}
                </p>
                <p className="font-mono text-2xl text-fg">{stat * 7}</p>
                <p className="font-mono text-xs text-fg-subtle">
                  {t("admin.designSystem.demo.stable")}
                </p>
              </>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
