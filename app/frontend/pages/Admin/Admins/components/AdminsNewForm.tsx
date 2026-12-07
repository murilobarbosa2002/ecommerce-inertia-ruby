import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormSection from "@/components/admin/form-section/FormSection";
import SaveBar from "@/components/admin/save-bar/SaveBar";
import FieldError from "@/components/shared/field-error/FieldError";
import FormField from "@/components/shared/form-field/FormField";
import Label from "@/components/shared/label/Label";
import PasswordGenerator from "@/components/shared/password-generator/PasswordGenerator";
import Select from "@/components/shared/select/Select";

import { type AdminsNewProps } from "../New.types";
import useAdminsNewForm from "../useAdminsNewForm";

export default function AdminsNewForm({ roles, draft }: AdminsNewProps) {
  const { t } = useTranslation();
  const {
    register,
    errors,
    isSubmitting,
    isDirty,
    onSubmit,
    setValue,
    control,
    discard,
    draftStatus,
  } = useAdminsNewForm(draft);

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
      <FormSection
        title={t("admin.admins.new.identityTitle")}
        description={t("admin.admins.new.identityHint")}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="first_name"
            type="text"
            autoComplete="given-name"
            label={t("admin.admins.new.firstNameLabel")}
            error={
              errors.first_name
                ? t("admin.admins.new.firstNameRequired")
                : undefined
            }
            register={register("first_name")}
          />
          <FormField
            id="last_name"
            type="text"
            autoComplete="family-name"
            label={t("admin.admins.new.lastNameLabel")}
            error={
              errors.last_name
                ? t("admin.admins.new.lastNameRequired")
                : undefined
            }
            register={register("last_name")}
          />
        </div>
        <FormField
          id="email_address"
          type="email"
          autoComplete="email"
          label={t("admin.admins.new.emailLabel")}
          error={
            errors.email_address
              ? t("admin.admins.new.emailRequired")
              : undefined
          }
          register={register("email_address")}
        />
        <FormField
          id="phone"
          type="tel"
          autoComplete="tel-national"
          label={t("admin.admins.new.phoneLabel")}
          hint={t("admin.admins.new.phoneHint")}
          error={errors.phone ? t("admin.admins.new.phoneInvalid") : undefined}
          register={register("phone")}
        />
      </FormSection>

      <FormSection
        title={t("admin.admins.new.accessTitle")}
        description={t("admin.admins.new.accessHint")}
      >
        <div>
          <Label htmlFor="role_id">{t("admin.admins.new.roleLabel")}</Label>
          <Controller
            name="role_id"
            control={control}
            render={({ field }) => (
              <Select
                id="role_id"
                options={roleOptions}
                value={field.value}
                onValueChange={field.onChange}
                placeholder={t("admin.admins.new.rolePlaceholder")}
              />
            )}
          />
          {errors.role_id && (
            <FieldError>{t("admin.admins.new.roleRequired")}</FieldError>
          )}
        </div>

        <PasswordGenerator
          onGenerate={(password) => {
            setValue("password", password, {
              shouldValidate: true,
              shouldDirty: true,
            });
            setValue("password_confirmation", password, {
              shouldValidate: true,
              shouldDirty: true,
            });
          }}
        />

        <FormField
          id="password"
          type="password"
          autoComplete="new-password"
          label={t("admin.admins.new.passwordLabel")}
          error={
            errors.password ? t("admin.admins.new.passwordRequired") : undefined
          }
          register={register("password")}
        />
        <FormField
          id="password_confirmation"
          type="password"
          autoComplete="new-password"
          label={t("admin.admins.new.passwordConfirmationLabel")}
          error={
            errors.password_confirmation
              ? errors.password_confirmation.type === "custom"
                ? t("admin.admins.new.passwordMismatch")
                : t("admin.admins.new.passwordConfirmationRequired")
              : undefined
          }
          register={register("password_confirmation")}
        />
      </FormSection>

      <FormSection
        title={t("admin.admins.new.reasonTitle")}
        description={t("admin.admins.new.reasonHint")}
      >
        <FormField
          id="change_reason"
          type="text"
          label={t("admin.admins.new.changeReasonLabel")}
          error={
            errors.change_reason
              ? t("admin.admins.new.changeReasonRequired")
              : undefined
          }
          register={register("change_reason")}
        />
      </FormSection>

      <SaveBar
        label={t("admin.admins.new.saveBarLabel")}
        dirty={isDirty}
        saving={isSubmitting}
        dirtyLabel={
          draftStatus === "saving"
            ? t("admin.admins.draft.saving")
            : draftStatus === "saved"
              ? t("admin.admins.draft.saved")
              : t("admin.admins.new.dirtyLabel")
        }
        cleanLabel={t("admin.admins.new.cleanLabel")}
        submitLabel={t("admin.admins.new.submit")}
        savingLabel={t("admin.admins.new.submitting")}
        discardLabel={t("admin.admins.new.discard")}
        onDiscard={discard}
      />
    </form>
  );
}
