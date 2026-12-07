import { useEffect, useRef, useState } from "react";
import { router } from "@inertiajs/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";

import { admin_admin_draft_path, admin_admin_path } from "@/routes";

import { adminsEditSchema, type AdminsEditFormValues } from "./Edit.schema";
import { type AdminToEdit } from "./Edit.types";
import { type AdminDraft } from "./types";
import useDraftAutosave, {
  DRAFT_FIELDS,
  mergeDraftValues,
  pickDraftValues,
} from "./useDraftAutosave";

export default function useAdminsEditForm(
  admin: AdminToEdit,
  draft: AdminDraft | null,
) {
  const defaultValues: AdminsEditFormValues = {
    email_address: admin.email_address,
    first_name: admin.first_name,
    last_name: admin.last_name,
    phone: admin.phone ?? "",
    role_id: String(admin.role_id),
    change_reason: "",
  };
  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<AdminsEditFormValues>({
    resolver: zodResolver(adminsEditSchema),
    defaultValues,
  });
  const [baseline] = useState(() =>
    draft ? mergeDraftValues(defaultValues, draft) : null,
  );

  // O rascunho vale por cima dos dados salvos, mas o padrão do formulário
  // continua sendo o admin salvo: assim "alterações não salvas" e Descartar
  // comparam com o que está de fato gravado. Só vale o rascunho que já existia
  // ao abrir: o que chega depois é a resposta do próprio autosave e aplicá-lo
  // desfaria o que a pessoa fez (ex. Descartar).
  const openedWith = useRef(draft);
  useEffect(() => {
    const opened = openedWith.current;
    if (!opened) return;
    openedWith.current = null;
    DRAFT_FIELDS.forEach((field) => {
      const value = opened[field];
      if (value !== null) {
        setValue(field, String(value), { shouldDirty: true });
      }
    });
  }, [setValue]);

  const { status: draftStatus } = useDraftAutosave({
    values: pickDraftValues(useWatch({ control })),
    dirty: isDirty,
    draft,
    adminId: admin.id,
    baseline,
  });

  const onSubmit = handleSubmit((data) => {
    router.patch(admin_admin_path(admin.id), data);
  });

  // Descartar volta aos dados salvos e apaga o rascunho gravado.
  const discard = () => {
    reset();
    if (draft) {
      router.delete(admin_admin_draft_path(draft.id), { preserveScroll: true });
    }
  };

  return {
    register,
    errors,
    isSubmitting,
    isDirty,
    onSubmit,
    control,
    discard,
    draftStatus,
  };
}
