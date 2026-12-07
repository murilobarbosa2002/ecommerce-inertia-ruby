import { useTranslation } from "react-i18next";

import Button from "@/components/shared/button/Button";
import lastAccessLabel from "@/lib/admins/lastAccessLabel";

import { type RoleDraft } from "../Index.types";

export default function RoleDraftBanner({
  draft,
  onDiscard,
}: {
  draft: RoleDraft;
  onDiscard: () => void;
}) {
  const { t } = useTranslation();

  return (
    <div
      role="status"
      data-draft-banner=""
      className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-warning-text/30 bg-warning-soft px-4 py-3"
    >
      <div className="min-w-0">
        <p className="text-sm font-medium text-warning-text">
          {t("admin.roles.draft.bannerTitle")}
        </p>
        <p className="text-xs text-fg-muted">
          {t("admin.roles.draft.bannerDetail", {
            author: draft.author_name ?? t("admin.roles.draft.authorUnknown"),
            when: lastAccessLabel(draft.updated_at, new Date(), t),
          })}
          {" · "}
          {t("admin.roles.draft.bannerHint")}
        </p>
      </div>
      <Button type="button" intent="outline" size="sm" onClick={onDiscard}>
        {t("admin.roles.draft.discard")}
      </Button>
    </div>
  );
}
