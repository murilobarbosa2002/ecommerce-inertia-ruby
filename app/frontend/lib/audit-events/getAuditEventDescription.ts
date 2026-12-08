import { type ParseKeys, type TFunction } from "i18next";

import { type AuditEventRecord } from "./auditEvent.types";

// i18next só aceita string | number pra interpolação — os campos de e-mail
// do backend vêm string | null (admin/performed_by_admin podem não
// existir, ex. login_failed sem conta correspondente), e metadata é
// Record<string, unknown>, então o fallback precisa de um cast explícito.
function emailOrFallback(value: unknown): string {
  return typeof value === "string" ? value : "";
}

// Reusado pelo ActivityFeed (dashboard) e pela tela de auditoria completa —
// cobre os 27 tipos de AuditEvent#event_type, não só o subconjunto
// curado que o dashboard mostra.
export default function getAuditEventDescription(
  event: AuditEventRecord,
  t: TFunction,
): string {
  const email = emailOrFallback(event.admin_email);
  const actorEmail = emailOrFallback(event.performed_by_admin_email);

  switch (event.event_type) {
    case "login_succeeded":
      return t("admin.auditEvents.descriptions.loginSucceeded", { email });
    case "login_failed": {
      const failedEmail = emailOrFallback(
        event.admin_email ?? event.metadata.email_address,
      );
      const attempt = event.metadata.attempt;
      const maxAttempts = event.metadata.max_attempts;
      if (typeof attempt === "number" && typeof maxAttempts === "number") {
        return t("admin.auditEvents.descriptions.loginFailedWithAttempts", {
          email: failedEmail,
          attempt,
          maxAttempts,
        });
      }
      return t("admin.auditEvents.descriptions.loginFailed", {
        email: failedEmail,
      });
    }
    case "account_locked":
      return t("admin.auditEvents.descriptions.accountLocked", { email });
    case "account_unlocked":
      return t("admin.auditEvents.descriptions.accountUnlocked", { email });
    case "logout":
      return t("admin.auditEvents.descriptions.logout", { email });
    case "two_factor_enabled":
      return t("admin.auditEvents.descriptions.twoFactorEnabled", { email });
    case "two_factor_disabled":
      return t("admin.auditEvents.descriptions.twoFactorDisabled", { email });
    case "two_factor_verified":
      return t("admin.auditEvents.descriptions.twoFactorVerified", { email });
    case "two_factor_failed":
      return t("admin.auditEvents.descriptions.twoFactorFailed", { email });
    case "recovery_code_used":
      return t("admin.auditEvents.descriptions.recoveryCodeUsed", { email });
    case "password_reset_requested":
      return t("admin.auditEvents.descriptions.passwordResetRequested", {
        email,
      });
    case "password_reset_completed":
      return t("admin.auditEvents.descriptions.passwordResetCompleted", {
        email,
      });
    case "password_verified":
      return t("admin.auditEvents.descriptions.passwordVerified", { email });
    case "reauthentication_failed":
      return t("admin.auditEvents.descriptions.reauthenticationFailed", {
        email,
      });
    case "password_changed":
      return t("admin.auditEvents.descriptions.passwordChanged", { email });
    case "two_factor_reset_by_admin":
      return t("admin.auditEvents.descriptions.twoFactorResetByAdmin", {
        email,
        actorEmail,
      });
    case "store_settings_updated":
      return t("admin.auditEvents.descriptions.storeSettingsUpdated", {
        actorEmail,
      });
    case "admin_deleted": {
      const deletedEmail = emailOrFallback(
        event.admin_email ?? event.metadata.deleted_admin_email,
      );
      return t("admin.auditEvents.descriptions.adminDeleted", {
        email: deletedEmail,
        actorEmail,
      });
    }
    case "admin_draft_created":
    case "admin_draft_discarded":
    case "admin_draft_published": {
      // admin é o dono do rascunho de edição; em rascunho de novo admin não há.
      const isEdit = event.metadata.kind === "edit";
      const params = { email, actorEmail };
      if (event.event_type === "admin_draft_created") {
        return isEdit
          ? t("admin.auditEvents.descriptions.adminDraftCreatedEdit", params)
          : t("admin.auditEvents.descriptions.adminDraftCreatedNew", params);
      }
      if (event.event_type === "admin_draft_discarded") {
        return isEdit
          ? t("admin.auditEvents.descriptions.adminDraftDiscardedEdit", params)
          : t("admin.auditEvents.descriptions.adminDraftDiscardedNew", params);
      }
      return isEdit
        ? t("admin.auditEvents.descriptions.adminDraftPublishedEdit", params)
        : t("admin.auditEvents.descriptions.adminDraftPublishedNew", params);
    }
    case "role_draft_created":
    case "role_draft_discarded":
    case "role_draft_published": {
      const isEdit = event.metadata.kind === "edit";
      const role =
        typeof event.metadata.role_name === "string"
          ? event.metadata.role_name
          : "—";
      const params = { role, actorEmail };
      if (event.event_type === "role_draft_created") {
        return isEdit
          ? t("admin.auditEvents.descriptions.roleDraftCreatedEdit", params)
          : t("admin.auditEvents.descriptions.roleDraftCreatedNew", params);
      }
      if (event.event_type === "role_draft_discarded") {
        return isEdit
          ? t("admin.auditEvents.descriptions.roleDraftDiscardedEdit", params)
          : t("admin.auditEvents.descriptions.roleDraftDiscardedNew", params);
      }
      return isEdit
        ? t("admin.auditEvents.descriptions.roleDraftPublishedEdit", params)
        : t("admin.auditEvents.descriptions.roleDraftPublishedNew", params);
    }
    case "record_created":
    case "record_updated":
    case "record_destroyed": {
      const record = event.record;
      if (!record) return event.event_type;
      return t(
        `admin.auditEvents.descriptions.record.${record.entity}.${record.action}` as ParseKeys,
        {
          actor:
            actorEmail === ""
              ? t("admin.auditEvents.descriptions.systemActor")
              : actorEmail,
          label: record.label ?? "—",
          secondary: record.secondary ?? "—",
        },
      );
    }
    default:
      return event.event_type;
  }
}
