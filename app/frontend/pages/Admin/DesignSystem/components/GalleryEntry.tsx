import { useTranslation } from "react-i18next";

import Card from "@/components/shared/card/Card";

import { type DesignSystemEntry } from "../types";

export default function GalleryEntry({ entry }: { entry: DesignSystemEntry }) {
  const { t } = useTranslation();
  const Demo = entry.component;

  return (
    <Card
      id={entry.id}
      role="region"
      aria-labelledby={`${entry.id}-title`}
      className="scroll-mt-24 space-y-5"
    >
      <header className="space-y-1">
        <h3
          id={`${entry.id}-title`}
          className="text-base font-semibold text-fg"
        >
          {t(entry.titleKey)}
        </h3>
        <p className="text-sm text-fg-muted">{t(entry.descriptionKey)}</p>
      </header>

      <Demo />
    </Card>
  );
}
