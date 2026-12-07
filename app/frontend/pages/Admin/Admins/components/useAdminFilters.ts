import { useState } from "react";

import { type AdminStatus } from "../Index.types";

type ReloadFn = (overrides: {
  page: number;
  search?: string;
  extra?: Record<string, string | number | boolean>;
}) => void;

// Filtros da lista de admins (papel, 2FA e aba): estado + orquestração do
// reload, num hook próprio ao lado do componente (docs/adr/0029). Todo
// filtro roda no servidor; os parâmetros vão como lista separada por vírgula
// (o qs do Inertia descarta array vazio). Mudar um filtro fecha o detalhe
// aberto (admins_open vazio) e volta à página 1.
export default function useAdminFilters({ reload }: { reload: ReloadFn }) {
  const [roleIds, setRoleIds] = useState<string[]>([]);
  const [twoFactor, setTwoFactor] = useState<string[]>([]);
  const [status, setStatus] = useState<AdminStatus>("all");

  const activeFilterCount =
    (roleIds.length > 0 ? 1 : 0) +
    (twoFactor.length > 0 ? 1 : 0) +
    (status !== "all" ? 1 : 0);

  const apply = (next: {
    roleIds: string[];
    twoFactor: string[];
    status: AdminStatus;
    search?: string;
  }) => {
    setRoleIds(next.roleIds);
    setTwoFactor(next.twoFactor);
    setStatus(next.status);
    reload({
      page: 1,
      ...(next.search === undefined ? {} : { search: next.search }),
      extra: {
        admins_roles: next.roleIds.join(","),
        admins_two_factor: next.twoFactor.join(","),
        admins_status: next.status === "all" ? "" : next.status,
        admins_open: "",
      },
    });
  };

  return {
    roleIds,
    twoFactor,
    status,
    activeFilterCount,
    changeRoles: (next: string[]) => {
      apply({ roleIds: next, twoFactor, status });
    },
    changeTwoFactor: (next: string[]) => {
      apply({ roleIds, twoFactor: next, status });
    },
    changeStatus: (next: AdminStatus) => {
      apply({ roleIds, twoFactor, status: next });
    },
    clearFilters: () => {
      apply({ roleIds: [], twoFactor: [], status: "all", search: "" });
    },
  };
}
