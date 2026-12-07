import { router } from "@inertiajs/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { admin_role_path } from "@/routes";

import {
  deleteRoleSchema,
  type DeleteRoleFormValues,
} from "../DeleteRole.schema";

export default function useDeleteRoleForm(
  roleId: number,
  withoutGuard: <T>(visit: () => T) => T,
) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DeleteRoleFormValues>({
    resolver: zodResolver(deleteRoleSchema),
    defaultValues: { change_reason: "" },
  });

  const onSubmit = handleSubmit((data) => {
    withoutGuard(() => {
      router.delete(admin_role_path(roleId), { data });
    });
  });

  return { register, errors, isSubmitting, onSubmit, reset };
}
