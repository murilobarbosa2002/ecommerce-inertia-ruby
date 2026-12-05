import { useTranslation } from "react-i18next";

import { keyOfSequence } from "@/lib/quick-actions/shortcutBindings";

import { type ShortcutHintProps } from "./ShortcutHint.types";

export default function ShortcutHint({
  prefix,
  options,
  inline = false,
}: ShortcutHintProps) {
  const { t } = useTranslation();
  const visible = prefix !== null && options.length > 0;
  const placement = inline
    ? "w-fit"
    : "fixed bottom-5 left-5 z-70 translate-y-2.5";

  return (
    <div
      role="status"
      data-shortcut-hint={visible ? "visible" : "hidden"}
      className={`${placement} pointer-events-none flex items-center gap-3.5 rounded-xl border border-line-strong bg-surface/90 px-3.5 py-[9px] text-fg-muted opacity-0 shadow-popover backdrop-blur-lg transition duration-250 ease-[cubic-bezier(0.2,1.2,0.3,1)] data-[shortcut-hint=visible]:translate-y-0 data-[shortcut-hint=visible]:opacity-100 motion-reduce:transition-none`}
    >
      {visible ? (
        <>
          <kbd className="rounded-[5px] bg-accent px-1.5 py-px font-mono text-[11px] leading-[normal] font-medium text-accent-fg uppercase shadow-[0_0_12px_-2px_var(--accent)]">
            {prefix}
          </kbd>
          {options.map((option) => (
            <span
              key={option.action.key}
              className="inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <kbd className="rounded-[5px] border border-line-strong bg-surface-strong px-1.5 py-px font-mono text-[11px] leading-[normal] font-medium text-fg uppercase">
                {keyOfSequence(option.sequence)}
              </kbd>
              {t(option.action.labelKey)}
            </span>
          ))}
        </>
      ) : null}
    </div>
  );
}
