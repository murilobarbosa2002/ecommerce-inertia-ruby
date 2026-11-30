import { useState } from "react";
import { useTranslation } from "react-i18next";

import Button from "@/components/shared/button/Button";
import Dialog from "@/components/shared/dialog/Dialog";

export default function DialogEntry() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        intent="secondary"
        onClick={() => {
          setOpen(true);
        }}
      >
        {t("admin.designSystem.demo.open")}
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title={t("admin.designSystem.demo.dialogTitle")}
        description={t("admin.designSystem.demo.dialogDescription")}
      >
        <Button
          onClick={() => {
            setOpen(false);
          }}
        >
          {t("admin.designSystem.demo.close")}
        </Button>
      </Dialog>
    </>
  );
}
