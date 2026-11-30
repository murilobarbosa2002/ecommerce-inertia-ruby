import Button from "@/components/shared/button/Button";

import { type SaveBarProps } from "./SaveBar.types";

export default function SaveBar({
  label,
  dirty,
  saving = false,
  dirtyLabel,
  cleanLabel,
  submitLabel,
  savingLabel,
  discardLabel,
  onDiscard,
}: SaveBarProps) {
  return (
    <div
      role="region"
      aria-label={label}
      className="sticky bottom-0 z-20 flex items-center justify-between gap-3 rounded-card border border-line glass-surface px-4 py-3 shadow-popover"
    >
      <p
        role="status"
        data-save-state={dirty ? "dirty" : "clean"}
        className="flex items-center gap-2 text-sm text-fg-muted"
      >
        <span
          aria-hidden="true"
          className={`size-1.5 rounded-full ${dirty ? "bg-warning-text" : "bg-success-text"}`}
        />
        {dirty ? dirtyLabel : cleanLabel}
      </p>

      <div className="flex items-center gap-2">
        {dirty && onDiscard && (
          <Button
            type="button"
            intent="secondary"
            disabled={saving}
            onClick={onDiscard}
          >
            {discardLabel}
          </Button>
        )}
        <Button type="submit" loading={saving} disabled={!dirty}>
          {saving ? savingLabel : submitLabel}
        </Button>
      </div>
    </div>
  );
}
