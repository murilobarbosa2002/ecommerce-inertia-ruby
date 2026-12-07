import { useEffect } from "react";
import { router } from "@inertiajs/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import useUnsavedChangesGuard from "@/hooks/useUnsavedChangesGuard";
import { admin_role_path, admin_roles_path } from "@/routes";

import { type OpenRole } from "./Index.types";
import { roleSchema, type RoleFormValues } from "./Role.schema";

function defaultsFor(role: OpenRole | null): RoleFormValues {
  return {
    name: role?.name ?? "",
    permission_ids: role?.permission_ids ?? [],
    change_reason: "",
  };
}

export default function useRoleEditor(role: OpenRole | null) {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<RoleFormValues>({
    resolver: zodResolver(roleSchema),
    defaultValues: defaultsFor(role),
  });
  const withoutGuard = useUnsavedChangesGuard(
    isDirty,
    t("admin.roles.editor.leaveConfirm"),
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

  const onSubmit = handleSubmit((data) => {
    withoutGuard(() => {
      if (role) {
        router.patch(admin_role_path(role.id), data, { preserveScroll: true });
      } else {
        router.post(admin_roles_path(), data, { preserveScroll: true });
      }
    });
  });

  const discard = () => {
    reset(defaultsFor(role));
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
  };
}
