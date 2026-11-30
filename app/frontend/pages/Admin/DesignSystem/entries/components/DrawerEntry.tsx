import { useState } from "react";
import { useTranslation } from "react-i18next";

import Button from "@/components/shared/button/Button";
import Drawer from "@/components/shared/drawer/Drawer";

export default function DrawerEntry() {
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
      <Drawer
        open={open}
        onOpenChange={setOpen}
        title={t("admin.designSystem.demo.drawerTitle")}
      >
        <p className="text-sm text-fg-muted">
          {t("admin.designSystem.demo.drawerBody")}
        </p>
      </Drawer>
    </>
  );
}
