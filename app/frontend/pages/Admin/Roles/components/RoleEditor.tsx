import { useState } from "react";
import { Trash2 } from "lucide-react";
import { type ParseKeys } from "i18next";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";

import SaveBar from "@/components/admin/save-bar/SaveBar";
import Button from "@/components/shared/button/Button";
import FormField from "@/components/shared/form-field/FormField";
import Label from "@/components/shared/label/Label";
import Switch from "@/components/shared/switch/Switch";
import { groupPermissions } from "@/config/permissionGroups";

import { type OpenRole, type RoleDraft } from "../Index.types";
import { type PermissionOption } from "../types";
import useRoleEditor from "../useRoleEditor";
import DeleteRoleDialog from "./DeleteRoleDialog";
import RoleAdmins from "./RoleAdmins";
import RoleDraftBanner from "./RoleDraftBanner";

export default function RoleEditor({
  record,
  permissions,
  draft,
}: {
  record: OpenRole | null;
  permissions: PermissionOption[];
  draft: RoleDraft | null;
}) {
  const role = record;
  const { t } = useTranslation();
  const [deleting, setDeleting] = useState(false);
  const {
    register,
    errors,
    isSubmitting,
    isDirty,
    control,
    onSubmit,
    discard,
    withoutGuard,
    draftStatus,
  } = useRoleEditor(role, draft);
  const groups = groupPermissions(permissions);
  const mode = role ? "edit" : "new";
  const hasAdmins = role !== null && role.admins_count > 0;

  return (
    <form
      onSubmit={(event) => {
        void onSubmit(event);
      }}
      className="space-y-5"
      noValidate
      data-role-editor={mode}
    >
      {draft && <RoleDraftBanner draft={draft} onDiscard={discard} />}

      <header>
        <h2 className="text-lg font-semibold text-fg">
          {role ? role.name : t("admin.roles.editor.newTitle")}
        </h2>
        {role && (
          <p className="font-mono text-xs text-fg-subtle">
            {t("admin.roles.index.adminsCount", { count: role.admins_count })}
          </p>
        )}
      </header>

      <FormField
        id="role_name"
        type="text"
        label={t("admin.roles.editor.nameLabel")}
        error={errors.name ? t("admin.roles.editor.nameRequired") : undefined}
        register={register("name")}
      />

      <fieldset>
        <legend className="mb-3 font-mono text-xs font-medium tracking-wide text-fg-subtle uppercase">
          {t("admin.roles.editor.permissionsLabel")}
        </legend>
        <Controller
          name="permission_ids"
          control={control}
          render={({ field }) => (
            <div className="space-y-4">
              {groups.map((group) => (
                <div key={group.id}>
                  <h3 className="mb-1.5 text-sm font-medium text-fg">
                    {t(`admin.permissions.groups.${group.id}` as ParseKeys)}
                  </h3>
                  <ul className="divide-y divide-line rounded-control border border-line">
                    {group.permissions.map((permission) => {
                      const id = `role-permission-${String(permission.id)}`;

                      return (
                        <li
                          key={permission.id}
                          className="flex items-start justify-between gap-3 px-3 py-2"
                        >
                          <div className="min-w-0">
                            <Label htmlFor={id} className="mb-0 font-mono">
                              {permission.key}
                            </Label>
                            <p className="text-sm text-fg-muted">
                              {permission.description}
                            </p>
                          </div>
                          <Switch
                            id={id}
                            checked={field.value.includes(permission.id)}
                            onCheckedChange={(checked) => {
                              field.onChange(
                                checked
                                  ? [...field.value, permission.id]
                                  : field.value.filter(
                                      (value) => value !== permission.id,
                                    ),
                              );
                            }}
                          />
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          )}
        />
      </fieldset>

      <FormField
        id="role_change_reason"
        type="text"
        label={
          role
            ? t("admin.roles.editor.changeReasonLabel")
            : t("admin.roles.editor.createReasonLabel")
        }
        error={
          errors.change_reason
            ? t("admin.roles.editor.changeReasonRequired")
            : undefined
        }
        register={register("change_reason")}
      />

      <SaveBar
        label={t("admin.roles.editor.saveBarLabel")}
        dirty={isDirty}
        saving={isSubmitting}
        dirtyLabel={
          draftStatus === "saving"
            ? t("admin.roles.draft.saving")
            : draftStatus === "saved"
              ? t("admin.roles.draft.saved")
              : t("admin.roles.editor.dirtyLabel")
        }
        cleanLabel={t("admin.roles.editor.cleanLabel")}
        submitLabel={
          role
            ? t("admin.roles.editor.submit")
            : t("admin.roles.editor.submitNew")
        }
        savingLabel={t("admin.roles.editor.submitting")}
        discardLabel={t("admin.roles.editor.discard")}
        onDiscard={discard}
      />

      {role && <RoleAdmins role={role} />}

      {role && (
        <section
          aria-label={t("admin.roles.destroy.sectionTitle")}
          className="space-y-2 rounded-control border border-danger-text/30 p-3"
        >
          <h3 className="text-sm font-medium text-fg">
            {t("admin.roles.destroy.sectionTitle")}
          </h3>
          <p className="text-sm text-fg-muted">
            {hasAdmins
              ? t("admin.roles.destroy.blockedByAdmins", {
                  count: role.admins_count,
                })
              : t("admin.roles.destroy.sectionHint")}
          </p>
          <Button
            type="button"
            intent="danger"
            disabled={hasAdmins}
            onClick={() => {
              setDeleting(true);
            }}
          >
            <Trash2 className="size-4" aria-hidden="true" />
            {t("admin.roles.destroy.button")}
          </Button>
          <DeleteRoleDialog
            roleId={role.id}
            roleName={role.name}
            open={deleting}
            onOpenChange={setDeleting}
            withoutGuard={withoutGuard}
          />
        </section>
      )}
    </form>
  );
}
