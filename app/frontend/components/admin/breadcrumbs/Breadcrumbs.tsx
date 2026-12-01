import { useTranslation } from "react-i18next";

import { type BreadcrumbsProps } from "./Breadcrumbs.types";

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  const { t } = useTranslation();

  return (
    <nav aria-label={t("shared.panelLayout.breadcrumbs")} className="min-w-0">
      <ol className="flex items-center gap-1.5 text-[13.5px]">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li
              key={`${String(index)}-${item}`}
              className={
                isCurrent
                  ? "flex min-w-0 items-center gap-1.5"
                  : "hidden min-w-0 items-center gap-1.5 sm:flex"
              }
            >
              {index > 0 && (
                <span
                  className="hidden shrink-0 text-fg-subtle sm:block"
                  aria-hidden="true"
                >
                  /
                </span>
              )}
              <span
                aria-current={isCurrent ? "page" : undefined}
                className={
                  isCurrent
                    ? "truncate font-medium text-fg"
                    : "truncate text-fg-subtle"
                }
              >
                {item}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
