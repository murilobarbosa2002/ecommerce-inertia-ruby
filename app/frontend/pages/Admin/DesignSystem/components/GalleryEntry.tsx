import { useTranslation } from "react-i18next";

import Card from "@/components/shared/card/Card";

import entryAnchor from "../entryAnchor";
import { type DesignSystemEntry } from "../types";

export default function GalleryEntry({ entry }: { entry: DesignSystemEntry }) {
  const { t } = useTranslation();
  const Demo = entry.component;
  const anchor = entryAnchor(entry.id);

  return (
    <Card
      id={anchor}
      role="region"
      aria-labelledby={`${anchor}-title`}
      className="scroll-mt-24 space-y-5"
    >
      <header className="space-y-1">
        <h3 id={`${anchor}-title`} className="text-base font-semibold text-fg">
          {t(entry.titleKey)}
        </h3>
        <p className="text-sm text-fg-muted">{t(entry.descriptionKey)}</p>
      </header>

      <Demo />
    </Card>
  );
}
