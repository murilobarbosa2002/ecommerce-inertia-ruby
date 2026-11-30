import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormField from "@/components/shared/form-field/FormField";

interface DemoValues {
  email: string;
}

export default function FormFieldEntry() {
  const { t } = useTranslation();
  const { register } = useForm<DemoValues>();

  return (
    <div className="max-w-sm space-y-4">
      <FormField
        id="gallery-form-field"
        label={t("admin.designSystem.demo.email")}
        type="email"
        register={register("email")}
      />
      <FormField
        id="gallery-form-field-error"
        label={t("admin.designSystem.demo.email")}
        type="email"
        error={t("admin.designSystem.demo.emailRequired")}
        register={register("email")}
      />
    </div>
  );
}
