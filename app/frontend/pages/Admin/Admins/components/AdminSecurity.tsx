import { useState } from "react";
import { router, usePage } from "@inertiajs/react";
import { useTranslation } from "react-i18next";

import FormSection from "@/components/admin/form-section/FormSection";
import Button from "@/components/shared/button/Button";
import ConfirmDialog from "@/components/shared/confirm-dialog/ConfirmDialog";
import { reset_two_factor_admin_admin_path } from "@/routes";
import { type SharedProps } from "@/types";

import { type AdminsEditProps } from "../Edit.types";
import DeleteAdminDialog from "./DeleteAdminDialog";

export default function AdminSecurity({
  admin,
}: Pick<AdminsEditProps, "admin">) {
  const { t } = useTranslation();
  const [resetOpen, setResetOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const {
    props: { current_admin_permissions },
  } = usePage<SharedProps>();

  const canReset = current_admin_permissions.includes("reset_two_factor");
  const canDelete = current_admin_permissions.includes("delete_admin");

  if (!canReset && !canDelete) return null;

  const resetBlocked = admin.is_self
    ? t("admin.admins.edit.resetBlockedSelf")
    : admin.two_factor_enabled
      ? null
      : t("admin.admins.edit.resetBlockedPending");
  const deleteBlocked = admin.is_self
    ? t("admin.admins.edit.deleteBlockedSelf")
    : admin.last_owner
      ? t("admin.admins.edit.deleteBlockedLastOwner")
      : null;

  return (
    <FormSection
      title={t("admin.admins.edit.securityTitle")}
      description={t("admin.admins.edit.securityHint")}
    >
      {canReset && (
        <div data-security-action="reset-two-factor">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium text-fg">
                {t("admin.admins.edit.resetTwoFactorTitle")}
              </p>
              <p className="mt-1 text-sm text-fg-muted">
                {t("admin.admins.edit.resetTwoFactorHint", {
                  name: admin.first_name,
                })}
              </p>
            </div>
            <Button
              type="button"
              intent="outline"
              disabled={resetBlocked !== null}
              onClick={() => {
                setResetOpen(true);
              }}
            >
              {t("admin.admins.edit.resetTwoFactorButton")}
            </Button>
          </div>
          {resetBlocked && (
            <p className="mt-2 text-xs text-fg-subtle">{resetBlocked}</p>
          )}
          <ConfirmDialog
            open={resetOpen}
            onOpenChange={setResetOpen}
            title={t("admin.admins.edit.resetTwoFactorConfirmTitle")}
            description={t("admin.admins.edit.resetTwoFactorConfirm")}
            confirmLabel={t("admin.admins.edit.resetTwoFactorButton")}
            cancelLabel={t("shared.confirmDialog.cancel")}
            confirmIntent="danger"
            onConfirm={() => {
              router.post(reset_two_factor_admin_admin_path(admin.id));
            }}
          />
        </div>
      )}

      {canDelete && (
        <div
          data-security-action="delete-admin"
          className={canReset ? "border-t border-line pt-4" : undefined}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium text-fg">
                {t("admin.admins.edit.deleteTitle")}
              </p>
              <p className="mt-1 text-sm text-fg-muted">
                {t("admin.admins.edit.deleteHint")}
              </p>
            </div>
            <Button
              type="button"
              intent="danger"
              disabled={deleteBlocked !== null}
              onClick={() => {
                setDeleteOpen(true);
              }}
            >
              {t("admin.admins.destroy.deleteButton")}
            </Button>
          </div>
          {deleteBlocked && (
            <p className="mt-2 text-xs text-fg-subtle">{deleteBlocked}</p>
          )}
          <DeleteAdminDialog
            adminId={admin.id}
            open={deleteOpen}
            onOpenChange={setDeleteOpen}
          />
        </div>
      )}
    </FormSection>
  );
}
