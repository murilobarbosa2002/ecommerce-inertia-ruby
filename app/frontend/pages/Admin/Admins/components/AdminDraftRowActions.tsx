import { useState } from "react";
import { Link, router } from "@inertiajs/react";
import { SquarePen, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import Button from "@/components/shared/button/Button";
import { button } from "@/components/shared/button/Button.variants";
import ConfirmDialog from "@/components/shared/confirm-dialog/ConfirmDialog";
import {
  admin_admin_draft_path,
  edit_admin_admin_path,
  new_admin_admin_path,
} from "@/routes";

import { type AdminDraftRow } from "../Index.types";

export default function AdminDraftRowActions({
  draft,
}: {
  draft: AdminDraftRow;
}) {
  const { t } = useTranslation();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const continueHref =
    draft.kind === "edit" && draft.admin_id !== null
      ? edit_admin_admin_path(draft.admin_id)
      : new_admin_admin_path({ draft: draft.id });

  return (
    <>
      <Link
        href={continueHref}
        className={button({ intent: "primary", fullWidth: true })}
      >
        <SquarePen className="size-4" aria-hidden="true" />
        {t("admin.admins.draft.continue")}
      </Link>
      <Button
        type="button"
        intent="danger"
        fullWidth
        onClick={() => {
          setConfirmOpen(true);
        }}
      >
        <Trash2 className="size-4" aria-hidden="true" />
        {t("admin.admins.draft.discardConfirmButton")}
      </Button>
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={t("admin.admins.draft.discardConfirmTitle")}
        description={t("admin.admins.draft.discardConfirmDescription")}
        confirmLabel={t("admin.admins.draft.discardConfirmButton")}
        cancelLabel={t("admin.admins.draft.cancel")}
        confirmIntent="danger"
        onConfirm={() => {
          router.delete(admin_admin_draft_path(draft.id), {
            preserveScroll: true,
          });
        }}
      />
    </>
  );
}
