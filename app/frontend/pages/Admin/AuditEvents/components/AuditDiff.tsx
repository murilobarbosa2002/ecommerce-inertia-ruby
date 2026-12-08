import { type ParseKeys } from "i18next";
import { useTranslation } from "react-i18next";

import { type AuditFieldChange } from "@/lib/audit-events/auditEvent.types";

function fieldLabel(
  field: string,
  t: (key: ParseKeys) => string,
  exists: (key: ParseKeys) => boolean,
): string {
  const key = `admin.auditEvents.fields.${field}` as ParseKeys;
  return exists(key) ? t(key) : field;
}

export default function AuditDiff({
  changes,
}: {
  changes: AuditFieldChange[];
}) {
  const { t, i18n } = useTranslation();

  if (changes.length === 0) {
    return (
      <p className="text-sm text-fg-muted">
        {t("admin.auditEvents.detail.noChanges")}
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line rounded-control border border-line">
      {changes.map((change) => (
        <li
          key={change.field}
          data-diff-field={change.field}
          className="px-3 py-2"
        >
          <p className="mb-1 font-mono text-xs text-fg-subtle">
            {fieldLabel(change.field, t, (key) => i18n.exists(key))}
          </p>
          {change.masked ? (
            <p className="text-sm text-fg-muted">
              {t(`admin.auditEvents.diff.masked.${change.change}` as ParseKeys)}
            </p>
          ) : (
            <div className="grid gap-1 text-sm sm:grid-cols-2">
              <p
                data-diff-side="before"
                className="rounded-control bg-danger-soft px-2 py-1 wrap-anywhere text-danger-text"
              >
                <span className="sr-only">
                  {t("admin.auditEvents.diff.before")}:{" "}
                </span>
                {change.before ?? t("admin.auditEvents.diff.empty")}
              </p>
              <p
                data-diff-side="after"
                className="rounded-control bg-success-soft px-2 py-1 wrap-anywhere text-success-text"
              >
                <span className="sr-only">
                  {t("admin.auditEvents.diff.after")}:{" "}
                </span>
                {change.after ?? t("admin.auditEvents.diff.empty")}
              </p>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
