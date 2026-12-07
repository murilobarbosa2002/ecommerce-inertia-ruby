import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormSection from "@/components/admin/form-section/FormSection";
import SaveBar from "@/components/admin/save-bar/SaveBar";
import FieldError from "@/components/shared/field-error/FieldError";
import FormField from "@/components/shared/form-field/FormField";
import Label from "@/components/shared/label/Label";
import Select from "@/components/shared/select/Select";

import { type AdminsEditProps } from "../Edit.types";
import AdminDraftBanner from "./AdminDraftBanner";
import useAdminsEditForm from "../useAdminsEditForm";

export default function AdminsEditForm({
  admin,
  roles,
  draft,
}: AdminsEditProps) {
  const { t } = useTranslation();
  const {
    register,
    errors,
    isSubmitting,
    isDirty,
    onSubmit,
    control,
    discard,
    draftStatus,
  } = useAdminsEditForm(admin, draft);

  const roleOptions = roles.map((role) => ({
    value: String(role.id),
    label: role.name,
  }));

  return (
    <form
      onSubmit={(event) => {
        void onSubmit(event);
      }}
      className="space-y-4"
      noValidate
    >
      {draft && <AdminDraftBanner draft={draft} onDiscard={discard} />}

      <FormSection
        title={t("admin.admins.edit.identityTitle")}
        description={t("admin.admins.edit.identityHint")}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="first_name"
            type="text"
            autoComplete="given-name"
            label={t("admin.admins.edit.firstNameLabel")}
            error={
              errors.first_name
                ? t("admin.admins.edit.firstNameRequired")
                : undefined
            }
            register={register("first_name")}
          />
          <FormField
            id="last_name"
            type="text"
            autoComplete="family-name"
            label={t("admin.admins.edit.lastNameLabel")}
            error={
              errors.last_name
                ? t("admin.admins.edit.lastNameRequired")
                : undefined
            }
            register={register("last_name")}
          />
        </div>
        <FormField
          id="email_address"
          type="email"
          autoComplete="email"
          label={t("admin.admins.edit.emailLabel")}
          error={
            errors.email_address
              ? t("admin.admins.edit.emailRequired")
              : undefined
          }
          register={register("email_address")}
        />
        <FormField
          id="phone"
          type="tel"
          autoComplete="tel-national"
          label={t("admin.admins.edit.phoneLabel")}
          hint={t("admin.admins.edit.phoneHint")}
          error={errors.phone ? t("admin.admins.edit.phoneInvalid") : undefined}
          register={register("phone")}
        />
      </FormSection>

      <FormSection
        title={t("admin.admins.edit.accessTitle")}
        description={t("admin.admins.edit.accessHint")}
      >
        <div>
          <Label htmlFor="role_id">{t("admin.admins.edit.roleLabel")}</Label>
          <Controller
            name="role_id"
            control={control}
            render={({ field }) => (
              <Select
                id="role_id"
                options={roleOptions}
                value={field.value}
                onValueChange={field.onChange}
                placeholder={t("admin.admins.edit.rolePlaceholder")}
              />
            )}
          />
          {errors.role_id && (
            <FieldError>{t("admin.admins.edit.roleRequired")}</FieldError>
          )}
        </div>
      </FormSection>

      <FormSection
        title={t("admin.admins.edit.reasonTitle")}
        description={t("admin.admins.edit.reasonHint")}
      >
        <FormField
          id="change_reason"
          type="text"
          label={t("admin.admins.edit.changeReasonLabel")}
          error={
            errors.change_reason
              ? t("admin.admins.edit.changeReasonRequired")
              : undefined
          }
          register={register("change_reason")}
        />
      </FormSection>

      <SaveBar
        label={t("admin.admins.edit.saveBarLabel")}
        dirty={isDirty}
        saving={isSubmitting}
        dirtyLabel={
          draftStatus === "saving"
            ? t("admin.admins.draft.saving")
            : draftStatus === "saved"
              ? t("admin.admins.draft.saved")
              : t("admin.admins.edit.dirtyLabel")
        }
        cleanLabel={t("admin.admins.edit.cleanLabel")}
        submitLabel={t("admin.admins.edit.submit")}
        savingLabel={t("admin.admins.edit.submitting")}
        discardLabel={t("admin.admins.edit.discard")}
        onDiscard={discard}
      />
    </form>
  );
}
