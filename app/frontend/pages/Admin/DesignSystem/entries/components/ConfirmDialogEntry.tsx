import { useState } from "react";
import { useTranslation } from "react-i18next";

import Button from "@/components/shared/button/Button";
import ConfirmDialog from "@/components/shared/confirm-dialog/ConfirmDialog";

import GalleryExample from "../../components/GalleryExample";
import GalleryVariant from "../../components/GalleryVariant";

type Intent = "primary" | "danger";

export default function ConfirmDialogEntry() {
  const { t } = useTranslation();
  const [intent, setIntent] = useState<Intent | null>(null);

  return (
    <>
      <GalleryExample label={t("admin.designSystem.sections.variants")}>
        {(["primary", "danger"] as const).map((option) => (
          <GalleryVariant key={option} name={option}>
            <Button
              intent={option === "danger" ? "danger" : "secondary"}
              onClick={() => {
                setIntent(option);
              }}
            >
              {t("admin.designSystem.demo.open")}
            </Button>
          </GalleryVariant>
        ))}
      </GalleryExample>
      <ConfirmDialog
        open={intent !== null}
        onOpenChange={(open) => {
          if (!open) setIntent(null);
        }}
        title={t("admin.designSystem.demo.confirmTitle")}
        description={t("admin.designSystem.demo.confirmDescription")}
        confirmLabel={t("admin.designSystem.demo.confirm")}
        cancelLabel={t("admin.designSystem.demo.cancel")}
        confirmIntent={intent ?? "primary"}
        onConfirm={() => {
          setIntent(null);
        }}
      />
    </>
  );
}
