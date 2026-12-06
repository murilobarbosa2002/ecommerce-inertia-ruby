import { useTranslation } from "react-i18next";

import Button from "@/components/shared/button/Button";
import FormField from "@/components/shared/form-field/FormField";

import useTwoFactorAuthenticationNewForm from "../useTwoFactorAuthenticationNewForm";

export default function TwoFactorAuthenticationNewForm() {
  const { t } = useTranslation();
  const { register, errors, isSubmitting, onSubmit } =
    useTwoFactorAuthenticationNewForm();

  return (
    <form
      onSubmit={(event) => {
        void onSubmit(event);
      }}
      className="space-y-3.5"
      noValidate
    >
      <FormField
        id="otp_code"
        type="text"
        inputMode="text"
        autoComplete="one-time-code"
        label={t("admin.twoFactorAuthentication.new.codeLabel")}
        hint={t("admin.twoFactorAuthentication.new.codeHint")}
        placeholder="000000"
        inputClassName="h-12 text-center font-mono text-[22px] tracking-[0.3em]"
        error={
          errors.otp_code
            ? t("admin.twoFactorAuthentication.new.codeRequired")
            : undefined
        }
        register={register("otp_code")}
      />

      <Button
        type="submit"
        size="lg"
        fullWidth
        loading={isSubmitting}
        className="mt-1.5"
      >
        {isSubmitting
          ? t("admin.twoFactorAuthentication.new.submitting")
          : t("admin.twoFactorAuthentication.new.submit")}
      </Button>
    </form>
  );
}
