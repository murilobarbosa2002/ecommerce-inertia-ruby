import { type SyntheticEvent, useState } from "react";
import { useTranslation } from "react-i18next";

import FormSection from "@/components/admin/form-section/FormSection";
import SaveBar from "@/components/admin/save-bar/SaveBar";
import Input from "@/components/shared/input/Input";
import Label from "@/components/shared/label/Label";

const FIELDS = ["one", "two", "three", "four"] as const;

export default function SaveBarEntry() {
  const { t } = useTranslation();
  const [values, setValues] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const dirty = FIELDS.some(
    (field) => (values[field] ?? "") !== (saved[field] ?? ""),
  );

  const submit = (event: SyntheticEvent) => {
    event.preventDefault();
    setSaving(true);
    window.setTimeout(() => {
      setSaved(values);
      setSaving(false);
    }, 900);
  };

  return (
    <form
      onSubmit={submit}
      data-save-bar-demo=""
      className="max-h-80 space-y-3 overflow-y-auto rounded-card border border-line p-3"
    >
      <FormSection
        title={t("admin.designSystem.demo.sectionIdentity")}
        description={t("admin.designSystem.demo.sectionIdentityHint")}
      >
        {FIELDS.map((field) => (
          <div key={field}>
            <Label htmlFor={`gallery-save-${field}`}>
              {t(`admin.designSystem.demo.field_${field}`)}
            </Label>
            <Input
              id={`gallery-save-${field}`}
              value={values[field] ?? ""}
              onChange={(event) => {
                setValues((current) => ({
                  ...current,
                  [field]: event.target.value,
                }));
              }}
            />
          </div>
        ))}
      </FormSection>
      <SaveBar
        label={t("admin.designSystem.demo.saveBarLabel")}
        dirty={dirty}
        saving={saving}
        dirtyLabel={t("admin.designSystem.demo.unsavedChanges")}
        cleanLabel={t("admin.designSystem.demo.allSaved")}
        submitLabel={t("admin.designSystem.demo.save")}
        savingLabel={t("admin.designSystem.demo.saving")}
        discardLabel={t("admin.designSystem.demo.discard")}
        onDiscard={() => {
          setValues(saved);
        }}
      />
    </form>
  );
}
