import { EllipsisVertical, Pencil, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import Button from "@/components/shared/button/Button";
import DropdownMenu from "@/components/shared/dropdown-menu/DropdownMenu";
import DropdownMenuContent from "@/components/shared/dropdown-menu/dropdown-menu-content/DropdownMenuContent";
import DropdownMenuItem from "@/components/shared/dropdown-menu/dropdown-menu-item/DropdownMenuItem";
import DropdownMenuLabel from "@/components/shared/dropdown-menu/dropdown-menu-label/DropdownMenuLabel";
import DropdownMenuSeparator from "@/components/shared/dropdown-menu/dropdown-menu-separator/DropdownMenuSeparator";
import DropdownMenuTrigger from "@/components/shared/dropdown-menu/dropdown-menu-trigger/DropdownMenuTrigger";

export default function DropdownMenuEntry() {
  const { t } = useTranslation();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button
          type="button"
          intent="ghost"
          size="icon"
          aria-label={t("admin.designSystem.demo.menuTrigger")}
        >
          <EllipsisVertical className="size-4" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>
          {t("admin.designSystem.demo.menuLabel")}
        </DropdownMenuLabel>
        <DropdownMenuItem>
          <Pencil className="size-4" aria-hidden="true" />
          {t("admin.designSystem.demo.menuEdit")}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Trash2 className="size-4" aria-hidden="true" />
          {t("admin.designSystem.demo.remove")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
