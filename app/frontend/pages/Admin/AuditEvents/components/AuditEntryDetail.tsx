import { type ParseKeys } from "i18next";
import { useTranslation } from "react-i18next";

import Badge from "@/components/shared/badge/Badge";
import { type AuditEntryDetail as Detail } from "@/lib/audit-events/auditEvent.types";
import getAuditEventDescription from "@/lib/audit-events/getAuditEventDescription";
import { getAuditEventBadgeTone } from "@/lib/audit-events/auditEventTypes";

import AuditDiff from "./AuditDiff";

const fullDate = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "long",
  timeStyle: "medium",
});

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="mb-0.5 font-mono text-xs tracking-wide text-fg-subtle uppercase">
        {label}
      </dt>
      <dd className="text-sm wrap-anywhere text-fg">{children}</dd>
    </div>
  );
}

export default function AuditEntryDetail({ entry }: { entry: Detail }) {
  const { t } = useTranslation();
  const metadata = Object.entries(entry.metadata);

  return (
    <div className="space-y-5" data-audit-detail={entry.key}>
      <header className="space-y-2">
        <Badge tone={getAuditEventBadgeTone(entry.event_type)}>
          {t(`admin.auditEvents.types.${entry.event_type}` as ParseKeys)}
        </Badge>
        <h2 className="text-base font-semibold text-fg">
          {getAuditEventDescription(entry, t)}
        </h2>
      </header>

      <dl className="space-y-3">
        <Row label={t("admin.auditEvents.detail.when")}>
          <time dateTime={entry.happened_at}>
            {fullDate.format(new Date(entry.happened_at))}
          </time>
        </Row>
        <Row label={t("admin.auditEvents.detail.actor")}>
          {entry.performed_by_admin_email ? (
            <>
              {entry.performed_by_admin_email}
              {entry.performed_by_admin_role_name && (
                <span className="block text-xs text-fg-subtle">
                  {entry.performed_by_admin_role_name}
                </span>
              )}
            </>
          ) : (
            t("admin.auditEvents.detail.noActor")
          )}
        </Row>
        {entry.admin_email && (
          <Row label={t("admin.auditEvents.detail.subject")}>
            {entry.admin_email}
          </Row>
        )}
        {entry.record?.change_reason && (
          <Row label={t("admin.auditEvents.detail.reason")}>
            {entry.record.change_reason}
          </Row>
        )}
        {entry.source === "event" && (
          <>
            <Row label={t("admin.auditEvents.detail.ip")}>
              <span className="font-mono">
                {entry.ip_address ?? t("admin.auditEvents.detail.unknown")}
              </span>
            </Row>
            <Row label={t("admin.auditEvents.detail.userAgent")}>
              {entry.user_agent ?? t("admin.auditEvents.detail.unknown")}
            </Row>
          </>
        )}
      </dl>

      {entry.changes !== null && (
        <section aria-label={t("admin.auditEvents.detail.changesTitle")}>
          <h3 className="mb-2 font-mono text-xs font-medium tracking-wide text-fg-subtle uppercase">
            {t("admin.auditEvents.detail.changesTitle")}
          </h3>
          <AuditDiff changes={entry.changes} />
        </section>
      )}

      {entry.source === "event" && metadata.length > 0 && (
        <section aria-label={t("admin.auditEvents.detail.metadataTitle")}>
          <h3 className="mb-2 font-mono text-xs font-medium tracking-wide text-fg-subtle uppercase">
            {t("admin.auditEvents.detail.metadataTitle")}
          </h3>
          <dl className="space-y-1 rounded-control border border-line px-3 py-2">
            {metadata.map(([key, value]) => (
              <div key={key} className="flex flex-wrap gap-x-2 text-sm">
                <dt className="font-mono text-fg-subtle">{key}</dt>
                <dd className="wrap-anywhere text-fg">
                  {typeof value === "string" ? value : JSON.stringify(value)}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  );
}
