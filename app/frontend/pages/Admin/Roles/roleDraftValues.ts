import { type RoleFormValues } from "./Role.schema";
import { type RoleDraft } from "./Index.types";

export type RoleDraftValues = Pick<
  RoleFormValues,
  "name" | "permission_ids" | "change_reason"
>;

// Só estes campos viajam para o rascunho. As permissões vão ordenadas: marcar e
// desmarcar na ordem que for não pode parecer uma alteração.
export function pickRoleDraftValues(values: {
  name?: string;
  permission_ids?: number[];
  change_reason?: string;
}): RoleDraftValues {
  return {
    name: values.name ?? "",
    permission_ids: [...(values.permission_ids ?? [])].sort((a, b) => a - b),
    change_reason: values.change_reason ?? "",
  };
}

// Valores do editor depois de aplicar o rascunho por cima do padrão: o que o
// rascunho já tem gravado, e que por isso não precisa ser gravado de novo.
export function mergeRoleDraftValues(
  base: RoleDraftValues,
  draft: RoleDraft,
): RoleDraftValues {
  return pickRoleDraftValues({
    name: draft.name ?? base.name,
    permission_ids: draft.permission_ids ?? base.permission_ids,
    change_reason: draft.change_reason ?? base.change_reason,
  });
}
