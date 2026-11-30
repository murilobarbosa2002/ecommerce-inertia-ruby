import { useState } from "react";
import { useTranslation } from "react-i18next";

import PasswordGenerator from "@/components/shared/password-generator/PasswordGenerator";

export default function PasswordGeneratorEntry() {
  const { t } = useTranslation();
  const [password, setPassword] = useState("");

  return (
    <div className="max-w-sm space-y-3">
      <PasswordGenerator onGenerate={setPassword} />
      <p className="font-mono text-sm break-all text-fg" aria-live="polite">
        {password || t("admin.designSystem.demo.generatedEmpty")}
      </p>
    </div>
  );
}
