import { useState } from "react";
import { useTranslation } from "react-i18next";

import Odometer from "@/components/motion/Odometer";
import Button from "@/components/shared/button/Button";

import GalleryExample from "../../components/GalleryExample";

const VALUES = ["128", "7", "2048", "99,9%"];

export default function OdometerEntry() {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);

  return (
    <GalleryExample label={t("admin.designSystem.sections.states")}>
      <Odometer
        value={VALUES[index]}
        className="font-mono text-3xl font-medium tracking-tight text-fg"
      />
      <Button
        intent="secondary"
        onClick={() => {
          setIndex((current) => (current + 1) % VALUES.length);
        }}
      >
        {t("admin.designSystem.demo.update")}
      </Button>
    </GalleryExample>
  );
}
