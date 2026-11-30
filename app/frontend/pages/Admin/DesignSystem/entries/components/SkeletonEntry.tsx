import { useTranslation } from "react-i18next";

import Skeleton from "@/components/shared/skeleton/Skeleton";

import GalleryExample from "../../components/GalleryExample";
import GalleryVariant from "../../components/GalleryVariant";

export default function SkeletonEntry() {
  const { t } = useTranslation();

  return (
    <GalleryExample label={t("admin.designSystem.sections.variants")}>
      <GalleryVariant name="block">
        <Skeleton shape="block" className="h-10 w-48" />
      </GalleryVariant>
      <GalleryVariant name="circle">
        <Skeleton shape="circle" className="size-10" />
      </GalleryVariant>
    </GalleryExample>
  );
}
