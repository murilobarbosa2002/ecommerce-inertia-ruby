import { useEffect, useRef, useState } from "react";
import { router } from "@inertiajs/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";

import useDraftAutosave from "@/hooks/useDraftAutosave";
import useUnsavedChangesGuard from "@/hooks/useUnsavedChangesGuard";
import {
  admin_role_draft_path,
  admin_role_drafts_path,
  admin_role_path,
  admin_roles_path,
} from "@/routes";

import { type OpenRole, type RoleDraft } from "./Index.types";
import { roleSchema, type RoleFormValues } from "./Role.schema";
import { mergeRoleDraftValues, pickRoleDraftValues } from "./roleDraftValues";

function defaultsFor(role: OpenRole | null): RoleFormValues {
  return {
    name: role?.name ?? "",
    permission_ids: role?.permission_ids ?? [],
    change_reason: "",
  };
}

export default function useRoleEditor(
  role: OpenRole | null,
  draft: RoleDraft | null,
) {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<RoleFormValues>({
    resolver: zodResolver(roleSchema),
    defaultValues: defaultsFor(role),
  });
  const withoutGuard = useUnsavedChangesGuard(
    isDirty,
    t("admin.roles.editor.leaveConfirm"),
  );
  const [baseline] = useState(() =>
    draft
      ? mergeRoleDraftValues(pickRoleDraftValues(defaultsFor(role)), draft)
      : null,
  );

  const savedName = role?.name;
  const savedPermissions = role?.permission_ids.join(",");
  useEffect(() => {
    if (savedName === undefined) return;
    reset({
      name: savedName,
      permission_ids: savedPermissions
        ? savedPermissions.split(",").map(Number)
        : [],
      change_reason: "",
    });
  }, [savedName, savedPermissions, reset]);

  // O rascunho vale por cima dos dados salvos, mas o padrão do formulário
  // continua sendo o papel salvo: "alterações não salvas" e Descartar comparam
  // com o que está de fato gravado. Só vale o rascunho que já existia ao abrir:
  // o que chega depois é a resposta do próprio autosave e aplicá-lo desfaria o
  // que a pessoa fez (ex. Descartar).
  const openedWith = useRef(draft);
  useEffect(() => {
    const opened = openedWith.current;
    if (!opened) return;
    openedWith.current = null;
    if (opened.name !== null) {
      setValue("name", opened.name, { shouldDirty: true });
    }
    if (opened.permission_ids !== null) {
      setValue("permission_ids", opened.permission_ids, { shouldDirty: true });
    }
    if (opened.change_reason !== null) {
      setValue("change_reason", opened.change_reason, { shouldDirty: true });
    }
  }, [setValue]);

  const { status: draftStatus } = useDraftAutosave({
    values: pickRoleDraftValues(useWatch({ control })),
    dirty: isDirty,
    draftId: draft?.id ?? null,
    baseline,
    createPath: admin_role_drafts_path,
    updatePath: admin_role_draft_path,
    createExtra: role ? { role_id: role.id } : undefined,
    runVisit: withoutGuard,
  });

  const onSubmit = handleSubmit((data) => {
    withoutGuard(() => {
      if (role) {
        router.patch(admin_role_path(role.id), data, { preserveScroll: true });
      } else {
        router.post(
          admin_roles_path(),
          draft ? { ...data, draft_id: draft.id } : data,
          { preserveScroll: true },
        );
      }
    });
  });

  // Descartar volta aos dados salvos e apaga o rascunho gravado.
  const discard = () => {
    reset(defaultsFor(role));
    if (draft) {
      withoutGuard(() => {
        router.delete(admin_role_draft_path(draft.id), {
          preserveScroll: true,
        });
      });
    }
  };

  return {
    register,
    errors,
    isSubmitting,
    isDirty,
    control,
    onSubmit,
    discard,
    withoutGuard,
    draftStatus,
  };
}
