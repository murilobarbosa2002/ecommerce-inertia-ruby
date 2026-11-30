import { useState } from "react";
import { useTranslation } from "react-i18next";

import FileDropzone from "@/components/shared/file-dropzone/FileDropzone";

const MAX_SIZE = 2 * 1024 * 1024;

export default function FileDropzoneEntry() {
  const { t } = useTranslation();
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="max-w-md">
      <FileDropzone
        id="gallery-file-dropzone"
        value={file}
        onChange={setFile}
        accept={["image/png", "image/jpeg"]}
        maxSize={MAX_SIZE}
        previewAlt={t("admin.designSystem.demo.previewAlt")}
        instructions={t("admin.designSystem.demo.dropzoneInstructions")}
        removeLabel={t("admin.designSystem.demo.remove")}
        invalidTypeError={t("admin.designSystem.demo.invalidType")}
        tooLargeError={t("admin.designSystem.demo.tooLarge")}
      />
    </div>
  );
}
