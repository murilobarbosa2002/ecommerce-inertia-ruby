import { afterEach, describe, expect, it, vi } from "vitest";

import {
  canSearchRecords,
  EMPTY_RECORDS,
  fetchPaletteRecords,
  recordItems,
  shouldSearchRecords,
} from "@/lib/command-palette/records";
import { admin_roles_path, edit_admin_admin_path } from "@/routes";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("canSearchRecords", () => {
  it("vale para quem tem a permissão de admins ou a de papéis", () => {
    expect(canSearchRecords(["manage_admins"])).toBe(true);
    expect(canSearchRecords(["manage_roles"])).toBe(true);
    expect(canSearchRecords(["manage_admins", "manage_roles"])).toBe(true);
  });

  it("não vale sem nenhuma das duas, mesmo com outras permissões", () => {
    expect(canSearchRecords([])).toBe(false);
    expect(canSearchRecords(["view_audit_log", "manage_store_settings"])).toBe(
      false,
    );
  });
});

describe("shouldSearchRecords", () => {
  it("exige ao menos 2 caracteres, sem contar espaços nas pontas", () => {
    expect(shouldSearchRecords("ma", ["manage_admins"])).toBe(true);
    expect(shouldSearchRecords("  ma  ", ["manage_admins"])).toBe(true);
    expect(shouldSearchRecords("m", ["manage_admins"])).toBe(false);
    expect(shouldSearchRecords("   ", ["manage_admins"])).toBe(false);
    expect(shouldSearchRecords("", ["manage_admins"])).toBe(false);
  });

  it("exige permissão", () => {
    expect(shouldSearchRecords("marina", [])).toBe(false);
  });
});

describe("recordItems", () => {
  it("transforma admins e papéis em itens com nome, e-mail e endereço de edição", () => {
    const items = recordItems({
      admins: [
        {
          id: 7,
          first_name: "Marina",
          last_name: "Souza",
          email_address: "marina@example.com",
          role_name: "Suporte",
        },
      ],
      roles: [{ id: 3, name: "Marinheiro" }],
    });

    expect(
      items.map(({ id, group, label, hint, href }) => ({
        id,
        group,
        label,
        hint,
        href,
      })),
    ).toEqual([
      {
        id: "admin-7",
        group: "admins",
        label: "Marina Souza",
        hint: "marina@example.com",
        href: edit_admin_admin_path(7),
      },
      {
        id: "role-3",
        group: "roles",
        label: "Marinheiro",
        hint: "",
        href: admin_roles_path({ roles_open: 3 }),
      },
    ]);
  });

  it("sem registros, não há itens", () => {
    expect(recordItems(EMPTY_RECORDS)).toEqual([]);
  });
});

describe("fetchPaletteRecords", () => {
  function stubFetch(response: unknown) {
    const fetchMock = vi.fn(() => Promise.resolve(response));
    vi.stubGlobal("fetch", fetchMock);

    return fetchMock;
  }

  function json(body: unknown, init: { ok?: boolean; type?: string } = {}) {
    return {
      ok: init.ok ?? true,
      headers: new Headers({ "content-type": init.type ?? "application/json" }),
      json: () => Promise.resolve(body),
    };
  }

  it("pede JSON ao endereço da busca com o texto codificado e devolve os registros", async () => {
    const fetchMock = stubFetch(
      json({ admins: [], roles: [{ id: 1, name: "Dono" }] }),
    );
    const controller = new AbortController();

    const records = await fetchPaletteRecords("ana & cia", controller.signal);

    expect(records.roles).toEqual([{ id: 1, name: "Dono" }]);
    expect(fetchMock).toHaveBeenCalledWith(
      "/admin/search?q=ana%20%26%20cia",
      expect.objectContaining({
        headers: { Accept: "application/json" },
        credentials: "same-origin",
        signal: controller.signal,
      }),
    );
  });

  it("rejeita resposta que não é JSON, que não é ok ou com formato inesperado", async () => {
    const signal = new AbortController().signal;

    stubFetch(json({}, { type: "text/html" }));
    await expect(fetchPaletteRecords("ana", signal)).rejects.toThrow();

    stubFetch(json({}, { ok: false }));
    await expect(fetchPaletteRecords("ana", signal)).rejects.toThrow();

    stubFetch(json({ admins: [{ id: "x" }], roles: [] }));
    await expect(fetchPaletteRecords("ana", signal)).rejects.toThrow();

    stubFetch(json({ roles: [] }));
    await expect(fetchPaletteRecords("ana", signal)).rejects.toThrow();
  });
});
