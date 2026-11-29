import { type MouseEvent } from "react";
import { useTranslation } from "react-i18next";

import { type SkipLinkProps } from "./SkipLink.types";
import { skipLink } from "./SkipLink.variants";

export default function SkipLink({ targetId }: SkipLinkProps) {
  const { t } = useTranslation();

  const focusTarget = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById(targetId)?.focus();
  };

  return (
    <a href={`#${targetId}`} onClick={focusTarget} className={skipLink()}>
      {t("shared.skipLink.label")}
    </a>
  );
}
