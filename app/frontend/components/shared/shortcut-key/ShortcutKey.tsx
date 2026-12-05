import { type ReactNode } from "react";

export default function ShortcutKey({ children }: { children: ReactNode }) {
  return (
    <kbd
      aria-hidden="true"
      data-shortcut-badge=""
      className="rounded-[4px] bg-black/24 px-[5px] py-px font-mono text-[10.5px] leading-[normal] font-medium"
    >
      {children}
    </kbd>
  );
}
