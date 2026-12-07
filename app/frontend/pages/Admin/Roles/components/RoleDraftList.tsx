import { useState } from "react";
import { Link, router } from "@inertiajs/react";
import { FilePen, SquarePen, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import Badge from "@/components/shared/badge/Badge";
import Button from "@/components/shared/button/Button";
import { button } from "@/components/shared/button/Button.variants";
import ConfirmDialog from "@/components/shared/confirm-dialog/ConfirmDialog";
import lastAccessLabel from "@/lib/admins/lastAccessLabel";
import { admin_role_draft_path, admin_roles_path } from "@/routes";

import { type RoleDraft } from "../Index.types";

function DraftItem({ draft }: { draft: RoleDraft }) {
  const { t } = useTranslation();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const title =
    draft.name ?? draft.role_name ?? t("admin.roles.draft.untitled");
  const continueHref =
    draft.kind === "edit" && draft.role_id !== null
      ? admin_roles_path({ roles_open: draft.role_id })
      : admin_roles_path({ roles_open: "new", draft: draft.id });

  return (
    <li className="flex flex-wrap items-center gap-3 rounded-card border border-line bg-surface px-4 py-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-control bg-surface-muted text-fg-muted">
        <FilePen className="size-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 font-medium text-fg">
          <span className="truncate">{title}</span>
          <Badge tone="warning">
            {draft.kind === "edit"
              ? t("admin.roles.draft.kindEdit")
              : t("admin.roles.draft.kindNew")}
          </Badge>
        </p>
        <p className="font-mono text-xs text-fg-subtle">
          {draft.author_name ?? t("admin.roles.draft.authorUnknown")}
          {" · "}
          {lastAccessLabel(draft.updated_at, new Date(), t)}
        </p>
      </div>
      <div className="flex gap-2">
        <Link
          href={continueHref}
          className={button({ intent: "primary", size: "sm" })}
        >
          <SquarePen className="size-4" aria-hidden="true" />
          {t("admin.roles.draft.continue")}
        </Link>
        <Button
          type="button"
          intent="danger"
          size="sm"
          onClick={() => {
            setConfirmOpen(true);
          }}
        >
          <Trash2 className="size-4" aria-hidden="true" />
          {t("admin.roles.draft.discardConfirmButton")}
        </Button>
      </div>
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={t("admin.roles.draft.discardConfirmTitle")}
        description={t("admin.roles.draft.discardConfirmDescription")}
        confirmLabel={t("admin.roles.draft.discardConfirmButton")}
        cancelLabel={t("admin.roles.draft.cancel")}
        confirmIntent="danger"
        onConfirm={() => {
          router.delete(admin_role_draft_path(draft.id), {
            preserveScroll: true,
          });
        }}
      />
    </li>
  );
}

export default function RoleDraftList({
  drafts,
  isLoading,
}: {
  drafts: RoleDraft[];
  isLoading: boolean;
}) {
  const { t } = useTranslation();

  return (
    <ul
      aria-label={t("admin.roles.draft.listLabel")}
      aria-busy={isLoading}
      className="space-y-2"
    >
      {drafts.map((draft) => (
        <DraftItem key={draft.id} draft={draft} />
      ))}
    </ul>
  );
}
