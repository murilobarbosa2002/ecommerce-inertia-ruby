import { type ReactNode } from "react";

interface GalleryExampleProps {
  label: string;
  children: ReactNode;
}

export default function GalleryExample({
  label,
  children,
}: GalleryExampleProps) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium tracking-wide text-fg-subtle uppercase">
        {label}
      </p>
      <div className="flex flex-wrap items-start gap-3">{children}</div>
    </div>
  );
}
