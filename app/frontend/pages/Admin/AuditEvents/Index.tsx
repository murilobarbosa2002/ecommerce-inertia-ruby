import { Head, router } from "@inertiajs/react";
import { type ParseKeys } from "i18next";
import { History } from "lucide-react";
import { useTranslation } from "react-i18next";

import Pagination from "@/components/admin/pagination/Pagination";
import PageHeader from "@/components/admin/page-header/PageHeader";
import withPanelLayout from "@/components/admin/panel-layout/withPanelLayout";
import Timeline from "@/components/admin/timeline/Timeline";
import Reveal from "@/components/motion/Reveal";
import Badge from "@/components/shared/badge/Badge";
import DataTableSearchInput from "@/components/shared/data-table/data-table-search-input/DataTableSearchInput";
import useDataTable from "@/components/shared/data-table/useDataTable";
import Drawer from "@/components/shared/drawer/Drawer";
import useMediaQuery from "@/hooks/useMediaQuery";
import {
  getAuditEventBadgeTone,
  getAuditEventIcon,
  getAuditEventTone,
} from "@/lib/audit-events/auditEventTypes";
import getAuditEventDescription from "@/lib/audit-events/getAuditEventDescription";

import AuditEntryDetail from "./components/AuditEntryDetail";
import AuditEventFilters from "./components/AuditEventFilters";
import { type AuditEventsIndexProps } from "./Index.types";

const SIDE_PANEL_QUERY = "(min-width: 1024px)";

export default function AuditEventsIndex({
  entries,
  actors,
  open_entry: openEntry,
}: AuditEventsIndexProps) {
  const { t } = useTranslation();
  const sidePanel = useMediaQuery(SIDE_PANEL_QUERY);
  const { search, isLoading, changeSearch, changePage, reload } = useDataTable({
    only: ["entries", "open_entry"],
    paramPrefix: "audit_events",
  });

  const syncOpenEntry = (key: string | number | null) => {
    router.reload({
      only: ["open_entry"],
      data: { audit_open: key ?? "" },
    });
  };

  const items = entries.records.map((entry) => ({
    id: entry.key,
    icon: getAuditEventIcon(entry.event_type),
    tone: getAuditEventTone(entry.event_type),
    content: getAuditEventDescription(entry, t),
    badge: (
      <Badge tone={getAuditEventBadgeTone(entry.event_type)} size="sm">
        {t(`admin.auditEvents.types.${entry.event_type}` as ParseKeys)}
      </Badge>
    ),
    happenedAt: entry.happened_at,
  }));

  const detail = openEntry ? <AuditEntryDetail entry={openEntry} /> : null;

  return (
    <>
      <Head title={t("admin.auditEvents.index.title")} />

      <PageHeader
        icon={History}
        eyebrow={{
          section: t("shared.panelLayout.sections.administration"),
          context: t("shared.pageHeader.requires", {
            permission: "view_audit_log",
          }),
        }}
        title={t("admin.auditEvents.index.title")}
        description={t("admin.auditEvents.index.description", {
          count: entries.total_count,
        })}
      />

      <Reveal direction="up" duration={0.3}>
        <div className="mb-4 flex items-center gap-3">
          <DataTableSearchInput
            value={search}
            onChange={changeSearch}
            placeholder={t("admin.auditEvents.index.searchPlaceholder")}
            className="max-w-none flex-1"
          />
          <AuditEventFilters actors={actors} reload={reload} />
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
        <div className="min-w-0" aria-busy={isLoading}>
          <Timeline
            items={items}
            headingLevel={3}
            emptyTitle={t("admin.auditEvents.index.emptyTitle")}
            emptyDescription={t("admin.auditEvents.index.emptyDescription")}
            onSelect={syncOpenEntry}
            selectedId={openEntry?.key ?? null}
          />

          <Pagination
            page={entries.page}
            totalPages={entries.total_pages}
            disabled={isLoading}
            onPrevious={() => {
              changePage(entries.page - 1);
            }}
            onNext={() => {
              changePage(entries.page + 1);
            }}
          />
        </div>

        {sidePanel && (
          <aside
            aria-label={t("admin.auditEvents.detail.panelLabel")}
            className="h-fit rounded-card border border-line glass-surface p-5 lg:sticky lg:top-4"
          >
            {detail ?? (
              <p className="text-sm text-fg-muted">
                {t("admin.auditEvents.detail.selectHint")}
              </p>
            )}
          </aside>
        )}
      </div>

      {!sidePanel && (
        <Drawer
          open={openEntry !== null}
          onOpenChange={(next) => {
            if (!next) syncOpenEntry(null);
          }}
          title={t("admin.auditEvents.detail.panelLabel")}
        >
          {detail}
        </Drawer>
      )}
    </>
  );
}

AuditEventsIndex.layout = withPanelLayout("admin.auditEvents.index.title");
