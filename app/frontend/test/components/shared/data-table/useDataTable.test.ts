import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { routerReloadMock } = vi.hoisted(() => ({
  routerReloadMock: vi.fn(),
}));

vi.mock("@inertiajs/react", () => ({
  router: { reload: routerReloadMock },
}));

import useDataTable, {
  SEARCH_DEBOUNCE_MS,
} from "@/components/shared/data-table/useDataTable";

beforeEach(() => {
  vi.useFakeTimers();
  routerReloadMock.mockClear();
});

afterEach(() => {
  vi.useRealTimers();
});

function waitSearchDebounce() {
  act(() => {
    vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS);
  });
}

describe("useDataTable", () => {
  describe("busca", () => {
    it("espera a pessoa parar de digitar e faz uma requisição só, com o texto final", () => {
      const { result } = renderHook(() =>
        useDataTable({ only: ["admins"], paramPrefix: "admins" }),
      );

      for (const value of ["m", "ma", "mar", "mari", "maria"]) {
        act(() => {
          result.current.changeSearch(value);
        });
      }

      expect(result.current.search).toBe("maria");
      expect(routerReloadMock).not.toHaveBeenCalled();

      waitSearchDebounce();

      expect(routerReloadMock).toHaveBeenCalledTimes(1);
      expect(routerReloadMock).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            admins_search: "maria",
          }) as Record<string, unknown>,
        }),
      );
    });

    it("substitui a entrada do histórico; ordenação e página continuam empilhando", () => {
      const { result } = renderHook(() =>
        useDataTable({ only: ["admins"], paramPrefix: "admins" }),
      );

      act(() => {
        result.current.changeSearch("ana");
      });
      waitSearchDebounce();
      expect(routerReloadMock).toHaveBeenLastCalledWith(
        expect.objectContaining({ replace: true }),
      );

      act(() => {
        result.current.changeSort("name");
      });
      expect(routerReloadMock).toHaveBeenLastCalledWith(
        expect.not.objectContaining({ replace: true }),
      );

      act(() => {
        result.current.changePage(2);
      });
      expect(routerReloadMock).toHaveBeenLastCalledWith(
        expect.not.objectContaining({ replace: true }),
      );
    });

    it("trocar de página com busca pendente leva o texto digitado e não volta pra página 1 depois", () => {
      const { result } = renderHook(() =>
        useDataTable({ only: ["admins"], paramPrefix: "admins" }),
      );

      act(() => {
        result.current.changeSearch("ana");
      });
      act(() => {
        result.current.changePage(2);
      });
      waitSearchDebounce();

      expect(routerReloadMock).toHaveBeenCalledTimes(1);
      expect(routerReloadMock).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            admins_page: 2,
            admins_search: "ana",
          }) as Record<string, unknown>,
        }),
      );
    });

    it("desmontar cancela a busca pendente", () => {
      const { result, unmount } = renderHook(() =>
        useDataTable({ only: ["admins"], paramPrefix: "admins" }),
      );

      act(() => {
        result.current.changeSearch("ana");
      });
      unmount();
      waitSearchDebounce();

      expect(routerReloadMock).not.toHaveBeenCalled();
    });
  });

  it("muda a busca, volta pra página 1 e recarrega só a prop pedida", () => {
    const { result } = renderHook(() =>
      useDataTable({ only: ["admins"], paramPrefix: "admins" }),
    );

    act(() => {
      result.current.changeSearch("ana");
    });
    waitSearchDebounce();

    expect(result.current.search).toBe("ana");
    expect(routerReloadMock).toHaveBeenCalledWith({
      only: ["admins"],
      data: {
        admins_page: 1,
        admins_search: "ana",
        admins_sort: "",
        admins_direction: "",
      },
      replace: true,
      onFinish: expect.any(Function) as () => void,
    });
  });

  it("ordena por uma coluna nova em ordem ascendente, voltando pra página 1", () => {
    const { result } = renderHook(() =>
      useDataTable({ only: ["admins"], paramPrefix: "admins" }),
    );

    act(() => {
      result.current.changeSort("email_address");
    });

    expect(result.current.sort).toEqual({
      column: "email_address",
      direction: "asc",
    });
    expect(routerReloadMock).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          admins_page: 1,
          admins_sort: "email_address",
          admins_direction: "asc",
        }) as Record<string, unknown>,
      }),
    );
  });

  it("alterna pra ordem descendente ao clicar de novo na mesma coluna", () => {
    const { result } = renderHook(() =>
      useDataTable({ only: ["admins"], paramPrefix: "admins" }),
    );

    act(() => {
      result.current.changeSort("email_address");
    });
    act(() => {
      result.current.changeSort("email_address");
    });

    expect(result.current.sort).toEqual({
      column: "email_address",
      direction: "desc",
    });
  });

  it("muda de página sem alterar busca/ordenação atuais", () => {
    const { result } = renderHook(() =>
      useDataTable({ only: ["admins"], paramPrefix: "admins" }),
    );

    act(() => {
      result.current.changeSearch("ana");
    });
    routerReloadMock.mockClear();

    act(() => {
      result.current.changePage(2);
    });

    expect(routerReloadMock).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          admins_page: 2,
          admins_search: "ana",
        }) as Record<string, unknown>,
      }),
    );
  });

  it("persiste filtros extras (reload com extra) em recargas seguintes", () => {
    const { result } = renderHook(() =>
      useDataTable({ only: ["audit_events"], paramPrefix: "audit_events" }),
    );

    act(() => {
      result.current.reload({
        page: 1,
        extra: { audit_events_actor_id: "7" },
      });
    });
    routerReloadMock.mockClear();

    act(() => {
      result.current.changeSearch("ana");
    });
    waitSearchDebounce();

    expect(routerReloadMock).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          audit_events_search: "ana",
          audit_events_actor_id: "7",
        }) as Record<string, unknown>,
      }),
    );
  });

  it("mescla um novo extra com o que já estava persistido, sem perder chaves antigas", () => {
    const { result } = renderHook(() =>
      useDataTable({ only: ["audit_events"], paramPrefix: "audit_events" }),
    );

    act(() => {
      result.current.reload({
        page: 1,
        extra: { audit_events_actor_id: "7" },
      });
    });
    act(() => {
      result.current.reload({
        page: 1,
        extra: { audit_events_from: "2026-01-01" },
      });
    });

    expect(routerReloadMock).toHaveBeenLastCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          audit_events_actor_id: "7",
          audit_events_from: "2026-01-01",
        }) as Record<string, unknown>,
      }),
    );
  });

  it("liga isLoading durante o reload e desliga quando ele termina", () => {
    const { result } = renderHook(() =>
      useDataTable({ only: ["admins"], paramPrefix: "admins" }),
    );

    act(() => {
      result.current.changePage(2);
    });
    expect(result.current.isLoading).toBe(true);

    const { onFinish } = routerReloadMock.mock.calls[0][0] as {
      onFinish: () => void;
    };
    act(() => {
      onFinish();
    });
    expect(result.current.isLoading).toBe(false);
  });

  it("reload com search novo atualiza o texto da busca (ex. Limpar filtros esvazia o campo)", () => {
    const { result } = renderHook(() =>
      useDataTable({ only: ["admins"], paramPrefix: "admins" }),
    );
    act(() => {
      result.current.changeSearch("ana");
    });
    expect(result.current.search).toBe("ana");

    act(() => {
      result.current.reload({ page: 1, search: "" });
    });

    expect(result.current.search).toBe("");
    expect(routerReloadMock).toHaveBeenLastCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ admins_search: "" }) as Record<
          string,
          unknown
        >,
      }),
    );
  });
});
