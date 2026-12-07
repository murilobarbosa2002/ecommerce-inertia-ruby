import { useEffect, useRef, useState } from "react";
import { router } from "@inertiajs/react";

import { admin_admin_draft_path, admin_admin_drafts_path } from "@/routes";

import { type AdminDraft } from "./types";

// Pausa depois da última tecla antes de gravar: digitar de uma vez vira uma
// requisição, não uma por letra.
export const DRAFT_AUTOSAVE_DELAY_MS = 1500;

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
export type DraftSaveStatus = "idle" | "saving" | "saved";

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

// Grava o rascunho sozinho depois de uma pausa na digitação, enquanto o
// formulário tem alteração não salva. Atualiza só a prop `draft` da página
// (partial reload), sem recarregar nem perder o que está na tela.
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
  // O que o servidor já tem: igual a isso, não há o que gravar. Sem isso,
  // abrir um rascunho o regravaria na hora (e uma gravação atrasada podia
  // chegar depois de Descartar).
  baseline?: DraftValues | null;
}) {
  const [status, setStatus] = useState<DraftSaveStatus>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastSent = useRef<string | null>(
    baseline ? JSON.stringify(baseline) : null,
  );
  const serialized = JSON.stringify(values);
  const draftId = draft?.id ?? null;

  useEffect(() => {
    if (!dirty || serialized === lastSent.current) return undefined;

    const payload = JSON.parse(serialized) as DraftValues;

    timer.current = setTimeout(() => {
      lastSent.current = serialized;
      setStatus("saving");
      const options = {
        only: ["draft"],
        preserveState: true,
        preserveScroll: true,
        replace: true,
        onSuccess: () => {
          setStatus("saved");
        },
        onError: () => {
          setStatus("idle");
        },
      };

      if (draftId === null) {
        router.post(
          admin_admin_drafts_path(),
          adminId === undefined ? payload : { ...payload, admin_id: adminId },
          options,
        );
      } else {
        router.patch(admin_admin_draft_path(draftId), payload, options);
      }
    }, DRAFT_AUTOSAVE_DELAY_MS);

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [serialized, dirty, draftId, adminId]);

  return { status };
}
