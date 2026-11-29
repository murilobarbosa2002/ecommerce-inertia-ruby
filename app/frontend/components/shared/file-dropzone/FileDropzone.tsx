import { useEffect, useState, type DragEvent } from "react";
import { ImageUp, X } from "lucide-react";

import Button from "@/components/shared/button/Button";
import FieldError from "@/components/shared/field-error/FieldError";

import { type FileDropzoneProps } from "./FileDropzone.types";
import { dropzone } from "./FileDropzone.variants";

export default function FileDropzone({
  id,
  value,
  onChange,
  accept,
  maxSize,
  previewUrl,
  previewAlt,
  instructions,
  removeLabel,
  invalidTypeError,
  tooLargeError,
}: FileDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [objectUrl, setObjectUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [objectUrl]);

  const previewSrc = objectUrl ?? previewUrl ?? null;

  const handleFile = (file: File) => {
    if (!accept.includes(file.type)) {
      setError(invalidTypeError);
      return;
    }

    if (file.size > maxSize) {
      setError(tooLargeError);
      return;
    }

    setError(null);
    setObjectUrl(URL.createObjectURL(file));
    onChange(file);
  };

  const cancelSelection = () => {
    setError(null);
    setObjectUrl(null);
    onChange(null);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files[0];
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    if (file) handleFile(file);
  };

  return (
    <div>
      <div
        role="presentation"
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => {
          setIsDragging(false);
        }}
        onDrop={handleDrop}
        className={dropzone({ dragging: isDragging, invalid: Boolean(error) })}
      >
        <label htmlFor={id} className="contents cursor-pointer">
          {previewSrc ? (
            <img
              src={previewSrc}
              alt={previewAlt}
              className="size-16 rounded-sm object-contain"
            />
          ) : (
            <ImageUp className="size-6 text-fg-subtle" aria-hidden="true" />
          )}
          <span className="text-sm text-fg-muted">{instructions}</span>
          <input
            id={id}
            type="file"
            accept={accept.join(",")}
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) handleFile(file);
              event.target.value = "";
            }}
          />
        </label>
      </div>

      {value && (
        <Button
          type="button"
          intent="ghost"
          size="sm"
          className="mt-2"
          onClick={cancelSelection}
        >
          <X className="size-4" aria-hidden="true" />
          {removeLabel}
        </Button>
      )}

      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}
