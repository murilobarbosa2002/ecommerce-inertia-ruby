import { useTranslation } from "react-i18next";

import Button from "@/components/shared/button/Button";
import Dialog from "@/components/shared/dialog/Dialog";
import FormField from "@/components/shared/form-field/FormField";

import useDeleteRoleForm from "./useDeleteRoleForm";

export default function DeleteRoleDialog({
  roleId,
  roleName,
  open,
  onOpenChange,
  withoutGuard,
}: {
  roleId: number;
  roleName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  withoutGuard: <T>(visit: () => T) => T;
}) {
  const { t } = useTranslation();
  const { register, errors, isSubmitting, onSubmit, reset } = useDeleteRoleForm(
    roleId,
    withoutGuard,
  );

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) reset();
        onOpenChange(next);
      }}
      title={t("admin.roles.destroy.dialogTitle", { name: roleName })}
      description={t("admin.roles.destroy.dialogDescription")}
    >
      <form
        onSubmit={(event) => {
          void onSubmit(event);
        }}
        className="flex flex-col gap-4"
        noValidate
      >
        <FormField
          id="delete_role_change_reason"
          type="text"
          label={t("admin.roles.destroy.changeReasonLabel")}
          error={
            errors.change_reason
              ? t("admin.roles.destroy.changeReasonRequired")
              : undefined
          }
          register={register("change_reason")}
        />
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            intent="outline"
            onClick={() => {
              onOpenChange(false);
            }}
          >
            {t("shared.confirmDialog.cancel")}
          </Button>
          <Button type="submit" intent="danger" disabled={isSubmitting}>
            {isSubmitting
              ? t("admin.roles.destroy.submitting")
              : t("admin.roles.destroy.submit")}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
