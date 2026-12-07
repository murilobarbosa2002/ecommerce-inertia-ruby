import { useTranslation } from "react-i18next";

import Button from "@/components/shared/button/Button";
import lastAccessLabel from "@/lib/admins/lastAccessLabel";

import { type AdminDraft } from "../types";

export default function AdminDraftBanner({
  draft,
  onDiscard,
}: {
  draft: AdminDraft;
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
          {t("admin.admins.draft.bannerTitle")}
        </p>
        <p className="text-xs text-fg-muted">
          {t("admin.admins.draft.bannerDetail", {
            author: draft.author_name ?? t("admin.admins.draft.authorUnknown"),
            when: lastAccessLabel(draft.updated_at, new Date(), t),
          })}
          {" · "}
          {t("admin.admins.draft.bannerHint")}
        </p>
      </div>
      <Button type="button" intent="outline" size="sm" onClick={onDiscard}>
        {t("admin.admins.draft.discard")}
      </Button>
    </div>
  );
}
