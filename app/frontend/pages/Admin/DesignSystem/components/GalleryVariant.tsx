import { type ReactNode } from "react";

interface GalleryVariantProps {
  name: string;
  children: ReactNode;
}

export default function GalleryVariant({
  name,
  children,
}: GalleryVariantProps) {
  return (
    <div className="flex flex-col items-start gap-1.5">
      {children}
      <code className="font-mono text-xs text-fg-subtle">{name}</code>
    </div>
  );
}
