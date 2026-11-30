import { useState } from "react";
import { useTranslation } from "react-i18next";

import Button from "@/components/shared/button/Button";
import Toast from "@/components/shared/toast/Toast";

import GalleryExample from "../../components/GalleryExample";
import GalleryVariant from "../../components/GalleryVariant";

type Tone = "notice" | "alert";

export default function ToastEntry() {
  const { t } = useTranslation();
  const [tone, setTone] = useState<Tone | null>(null);

  return (
    <>
      <GalleryExample label={t("admin.designSystem.sections.variants")}>
        {(["notice", "alert"] as const).map((option) => (
          <GalleryVariant key={option} name={option}>
            <Button
              intent="secondary"
              onClick={() => {
                setTone(option);
              }}
            >
              {t("admin.designSystem.demo.show")}
            </Button>
          </GalleryVariant>
        ))}
      </GalleryExample>
      <Toast
        open={tone !== null}
        onOpenChange={(open) => {
          if (!open) setTone(null);
        }}
        tone={tone ?? "notice"}
      >
        {tone === "alert"
          ? t("admin.designSystem.demo.alertMessage")
          : t("admin.designSystem.demo.noticeMessage")}
      </Toast>
    </>
  );
}
