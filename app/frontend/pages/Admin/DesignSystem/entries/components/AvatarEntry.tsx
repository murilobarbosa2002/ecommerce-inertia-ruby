import { useTranslation } from "react-i18next";

import Avatar from "@/components/shared/avatar/Avatar";

import GalleryExample from "../../components/GalleryExample";
import GalleryVariant from "../../components/GalleryVariant";

const sizes = ["sm", "md", "lg"] as const;

export default function AvatarEntry() {
  const { t } = useTranslation();

  return (
    <GalleryExample label={t("admin.designSystem.sections.sizes")}>
      {sizes.map((size) => (
        <GalleryVariant key={size} name={size}>
          <Avatar name={t("admin.designSystem.demo.avatarName")} size={size} />
        </GalleryVariant>
      ))}
    </GalleryExample>
  );
}
