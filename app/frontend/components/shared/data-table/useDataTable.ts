import { useEffect, useRef, useState } from "react";
import { router } from "@inertiajs/react";

import {
  type DataTableSort,
  type DataTableSortDirection,
} from "./DataTable.types";

// Mesmo shape que router.reload (Inertia) aceita em `data` — nunca
// `unknown`/`Record<string, unknown>`, que o tipo de RequestPayload
// rejeita.
type ExtraParams = Record<string, string | number | boolean>;

// Espera depois da última tecla antes de buscar: digitar "maria" de uma vez
// vira uma requisição, não cinco.
export const SEARCH_DEBOUNCE_MS = 300;

export interface UseDataTableOptions {
  // Prop(s) compartilhada(s) que essa tabela recarrega via Inertia
  // (router.reload só busca essas, sem recarregar a página inteira) —
  // mesmo padrão já usado no feed de atividade do dashboard.
  only: string[];
  // Prefixo dos parâmetros de query string (ex. "admins" -> admins_page,
  // admins_search, admins_sort, admins_direction) — evita colisão se um
  // dia duas tabelas existirem na mesma página.
  paramPrefix: string;
  defaultSort?: DataTableSort;
}

export default function useDataTable({
  only,
  paramPrefix,
  defaultSort,
}: UseDataTableOptions) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<DataTableSort | null>(defaultSort ?? null);
  const [isLoading, setIsLoading] = useState(false);
  // Filtros fora de busca/ordenação/página (ex. tipo de evento, período,
  // ator na tela de auditoria) — persistidos aqui pra toda chamada de
  // reload incluir o valor atual deles, não só a mudança que disparou essa
  // chamada específica. Admins/Papéis nunca passam `extra`, então isso
  // nunca sai de `{}` nesses dois casos (sem efeito nenhum).
  const [extraParams, setExtraParams] = useState<ExtraParams>({});
  const pendingSearch = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelPendingSearch = () => {
    if (pendingSearch.current) clearTimeout(pendingSearch.current);
    pendingSearch.current = null;
  };

  useEffect(() => cancelPendingSearch, []);

  // page nunca é estado local — a página atual sempre vem do prop que o
  // backend devolveu (ex. admins.page), igual ao ActivityFeed já faz; o
  // hook só manda o próximo valor pedido por quem chama changePage.
  const reload = (overrides: {
    page: number;
    search?: string;
    sort?: DataTableSort | null;
    extra?: ExtraParams;
    // Busca substitui a entrada atual do histórico em vez de empilhar uma
    // por consulta (o "voltar" sai da busca de uma vez, não letra por
    // letra). Ordenação, página e filtros continuam empilhando: são ações
    // deliberadas que faz sentido desfazer com "voltar".
    replace?: boolean;
  }) => {
    // Qualquer recarga cancela uma busca ainda esperando: sem isso, digitar
    // e logo trocar de página faria a busca atrasada disparar depois e
    // voltar pra página 1. O texto digitado já está em `search`.
    cancelPendingSearch();
    const nextSearch = overrides.search ?? search;
    const nextSort = overrides.sort !== undefined ? overrides.sort : sort;
    const nextExtra = overrides.extra
      ? { ...extraParams, ...overrides.extra }
      : extraParams;

    if (overrides.extra) setExtraParams(nextExtra);
    if (overrides.search !== undefined) setSearch(overrides.search);

    setIsLoading(true);
    router.reload({
      only,
      data: {
        [`${paramPrefix}_page`]: overrides.page,
        [`${paramPrefix}_search`]: nextSearch,
        [`${paramPrefix}_sort`]: nextSort?.column ?? "",
        [`${paramPrefix}_direction`]: nextSort?.direction ?? "",
        ...nextExtra,
      },
      ...(overrides.replace ? { replace: true } : {}),
      onFinish: () => {
        setIsLoading(false);
      },
    });
  };

  const changeSearch = (value: string) => {
    setSearch(value);
    cancelPendingSearch();
    pendingSearch.current = setTimeout(() => {
      reload({ page: 1, search: value, replace: true });
    }, SEARCH_DEBOUNCE_MS);
  };

  const changeSort = (column: string) => {
    const nextDirection: DataTableSortDirection =
      sort?.column === column && sort.direction === "asc" ? "desc" : "asc";
    const nextSort: DataTableSort = { column, direction: nextDirection };

    setSort(nextSort);
    reload({ page: 1, sort: nextSort });
  };

  const changePage = (page: number) => {
    reload({ page });
  };

  return {
    search,
    sort,
    isLoading,
    changeSearch,
    changeSort,
    changePage,
    reload,
  };
}
