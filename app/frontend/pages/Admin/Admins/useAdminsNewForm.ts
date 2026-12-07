import { useEffect, useRef, useState } from "react";
import { router } from "@inertiajs/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";

import { admin_admin_draft_path, admin_admins_path } from "@/routes";

import { adminsNewSchema, type AdminsNewFormValues } from "./New.schema";
import { type AdminDraft } from "./types";
import useDraftAutosave, {
  DRAFT_FIELDS,
  mergeDraftValues,
  pickDraftValues,
} from "./useDraftAutosave";

export default function useAdminsNewForm(draft: AdminDraft | null) {
  // role_id precisa de valor inicial definido (string vazia, não undefined):
  // sem isso o Select (Radix) começa "uncontrolled" e vira "controlled" ao
  // escolher uma opção, gerando o warning real do React.
  const defaultValues: AdminsNewFormValues = {
    email_address: "",
    first_name: "",
    last_name: "",
    phone: "",
    password: "",
    password_confirmation: "",
    role_id: "",
    change_reason: "",
  };
  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<AdminsNewFormValues>({
    resolver: zodResolver(adminsNewSchema),
    // role_id precisa de valor inicial definido (string vazia, não
    // undefined) — sem isso, o Select (Radix) começa "uncontrolled" e vira
    // "controlled" assim que uma opção é escolhida, gerando o warning real
    // do React de componente trocando de modo no meio da vida.
    defaultValues,
  });
  const [baseline] = useState(() =>
    draft ? mergeDraftValues(defaultValues, draft) : null,
  );

  // O rascunho preenche o formulário uma única vez, marcando os campos como
  // alterados (o admin ainda não existe, então tudo é "não salvo"). A senha
  // nunca vem do rascunho (docs/adr/0060). Só vale o rascunho que já existia ao
  // abrir; o que chega depois é a resposta do próprio autosave.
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
    baseline,
  });

  const onSubmit = handleSubmit((data) => {
    router.post(
      admin_admins_path(),
      draft ? { ...data, draft_id: draft.id } : data,
    );
  });

  // Limpar o formulário também descarta o rascunho gravado.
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
    setValue,
    control,
    discard,
    draftStatus,
  };
}
