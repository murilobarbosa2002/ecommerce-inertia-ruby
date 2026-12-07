import { admin_admin_draft_path, admin_admin_drafts_path } from "@/routes";
import useGenericDraftAutosave, {
  DRAFT_AUTOSAVE_DELAY_MS,
  type DraftSaveStatus,
} from "@/hooks/useDraftAutosave";

import { type AdminDraft } from "./types";

export { DRAFT_AUTOSAVE_DELAY_MS, type DraftSaveStatus };

// Os únicos campos que viajam para o rascunho. A senha NUNCA entra aqui
// (docs/adr/0060).
export const DRAFT_FIELDS = [
  "first_name",
  "last_name",
  "email_address",
  "phone",
  "role_id",
  "change_reason",
] as const;

export type DraftField = (typeof DRAFT_FIELDS)[number];
export type DraftValues = Record<DraftField, string>;

export function pickDraftValues(values: Record<string, unknown>): DraftValues {
  return Object.fromEntries(
    DRAFT_FIELDS.map((field) => {
      const value = values[field];
      return [field, typeof value === "string" ? value : ""];
    }),
  ) as DraftValues;
}

// Valores do formulário depois de aplicar o rascunho por cima do padrão: o que
// o rascunho já tem gravado, e que por isso não precisa ser gravado de novo.
export function mergeDraftValues(
  base: Record<string, unknown>,
  draft: AdminDraft,
): DraftValues {
  const merged: Record<string, unknown> = { ...base };
  DRAFT_FIELDS.forEach((field) => {
    const value = draft[field];
    if (value !== null) merged[field] = String(value);
  });
  return pickDraftValues(merged);
}

export default function useDraftAutosave({
  values,
  dirty,
  draft,
  adminId,
  baseline = null,
}: {
  values: DraftValues;
  dirty: boolean;
  draft: AdminDraft | null;
  adminId?: number;
  baseline?: DraftValues | null;
}) {
  return useGenericDraftAutosave({
    values,
    dirty,
    draftId: draft?.id ?? null,
    baseline,
    createPath: admin_admin_drafts_path,
    updatePath: admin_admin_draft_path,
    createExtra: adminId === undefined ? undefined : { admin_id: adminId },
  });
}
