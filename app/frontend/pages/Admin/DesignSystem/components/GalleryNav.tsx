import { useTranslation } from "react-i18next";

import entryAnchor from "../entryAnchor";
import { type DesignSystemEntry, type DesignSystemGroup } from "../types";

interface GalleryNavProps {
  groups: { group: DesignSystemGroup; entries: DesignSystemEntry[] }[];
}

export default function GalleryNav({ groups }: GalleryNavProps) {
  const { t } = useTranslation();

  return (
    <nav aria-label={t("admin.designSystem.nav")} className="hidden lg:block">
      <ul className="sticky top-20 space-y-5">
        {groups.map(({ group, entries }) => (
          <li key={group}>
            <p className="mb-2 text-xs font-semibold tracking-wide text-fg-subtle uppercase">
              {t(`admin.designSystem.groups.${group}`)}
            </p>
            <ul className="space-y-1">
              {entries.map((entry) => (
                <li key={entry.id}>
                  <a
                    href={`#${entryAnchor(entry.id)}`}
                    className="block rounded-control px-2 py-1 text-sm text-fg-muted hover:bg-surface-muted hover:text-fg"
                  >
                    {t(entry.titleKey)}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  );
}
