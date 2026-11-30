import { useState } from "react";
import { useTranslation } from "react-i18next";

import StaggerGroup from "@/components/motion/StaggerGroup";
import StaggerItem from "@/components/motion/StaggerItem";
import Button from "@/components/shared/button/Button";
import Card from "@/components/shared/card/Card";

import GalleryExample from "../../components/GalleryExample";

const ITEMS = [1, 2, 3];

export default function StaggerBlurEntry() {
  const { t } = useTranslation();
  const [run, setRun] = useState(0);

  return (
    <div className="space-y-4">
      <GalleryExample label={t("admin.designSystem.sections.states")}>
        <Button
          intent="secondary"
          onClick={() => {
            setRun((current) => current + 1);
          }}
        >
          {t("admin.designSystem.demo.replay")}
        </Button>
      </GalleryExample>
      <StaggerGroup
        key={run}
        staggerDelay={0.07}
        className="grid gap-3 sm:grid-cols-3"
      >
        {ITEMS.map((item) => (
          <StaggerItem key={item} effect="blur">
            <Card className="p-4 text-sm text-fg">
              {t("admin.designSystem.demo.cardTitle")} {item}
            </Card>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
}
