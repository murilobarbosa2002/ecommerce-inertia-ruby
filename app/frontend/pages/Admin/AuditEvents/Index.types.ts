import {
  type AuditEntry,
  type AuditEntryDetail,
} from "@/lib/audit-events/auditEvent.types";

export interface AuditActor {
  id: number;
  email_address: string;
}

export interface AuditEventsIndexProps {
  entries: {
    records: AuditEntry[];
    page: number;
    total_pages: number;
    total_count: number;
  };
  actors: AuditActor[];
  // Entrada aberta pela URL (?audit_open=event-12 ou change-7).
  open_entry: AuditEntryDetail | null;
}
