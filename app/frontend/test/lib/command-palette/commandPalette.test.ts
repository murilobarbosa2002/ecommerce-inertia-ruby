import { Sun } from "lucide-react";
import { describe, expect, it } from "vitest";

import quickActions from "@/config/quickActions";
import {
  buildPaletteItems,
  matchesQuery,
  moveActive,
  normalizeSearch,
} from "@/lib/command-palette/commandPalette";

const theme = {
  labelKey: "shared.commandPalette.toggleTheme" as const,
  icon: Sun,
};

const ALL = [
  "manage_admins",
  "manage_roles",
  "manage_store_settings",
  "view_audit_log",
];

function ids(permissions: string[]): string[] {
  return buildPaletteItems(quickActions, permissions, theme).map(
    (item) => `${item.group}:${item.id}`,
  );
}

describe("buildPaletteItems", () => {
  it("com todas as permissões, lista as páginas e as ações na ordem da paleta, e o tema por último", () => {
    expect(ids(ALL)).toEqual([
      "go:dashboard",
      "go:admins",
      "go:roles",
      "go:audit_events",
      "go:store_settings",
      "go:profile",
      "actions:new_admin",
      "actions:new_role",
      "actions:toggle_theme",
    ]);
  });

  it("sem permissão, só aparece o que não exige nenhuma (painel, perfil e tema)", () => {
    expect(ids([])).toEqual([
      "go:dashboard",
      "go:profile",
      "actions:toggle_theme",
    ]);
  });

  it("cada permissão libera só as suas páginas e ações", () => {
    expect(ids(["manage_roles"])).toEqual([
      "go:dashboard",
      "go:roles",
      "go:profile",
      "actions:new_role",
      "actions:toggle_theme",
    ]);
    expect(ids(["view_audit_log"])).toContain("go:audit_events");
    expect(ids(["view_audit_log"])).not.toContain("go:admins");
  });

  it("cada página leva ao endereço do catálogo e o tema não leva a nenhum", () => {
    const items = buildPaletteItems(quickActions, ALL, theme);

    expect(items.find((item) => item.id === "admins")?.command).toEqual({
      type: "visit",
      href: "/admin/admins",
    });
    expect(items.find((item) => item.id === "toggle_theme")?.command).toEqual({
      type: "toggleTheme",
    });
  });
});

describe("normalizeSearch e matchesQuery", () => {
  it("ignora acento e maiúscula", () => {
    expect(normalizeSearch("  Configurações ")).toBe("configuracoes");
    expect(matchesQuery("Configurações da loja", "CONFIGURACOES")).toBe(true);
    expect(matchesQuery("Papéis", "papeis")).toBe(true);
  });

  it("exige todas as palavras da busca", () => {
    expect(matchesQuery("Configurações da loja", "loja conf")).toBe(true);
    expect(matchesQuery("Configurações da loja", "loja admin")).toBe(false);
  });

  it("busca vazia ou só espaços combina com tudo", () => {
    expect(matchesQuery("Admins", "")).toBe(true);
    expect(matchesQuery("Admins", "   ")).toBe(true);
  });

  it("texto que não aparece não combina", () => {
    expect(matchesQuery("Admins", "zzz")).toBe(false);
  });
});

describe("moveActive", () => {
  it("avança e volta dando a volta nas pontas", () => {
    expect(moveActive(0, 3, "next")).toBe(1);
    expect(moveActive(2, 3, "next")).toBe(0);
    expect(moveActive(1, 3, "previous")).toBe(0);
    expect(moveActive(0, 3, "previous")).toBe(2);
  });

  it("vai para o primeiro e para o último", () => {
    expect(moveActive(1, 4, "first")).toBe(0);
    expect(moveActive(1, 4, "last")).toBe(3);
  });

  it("sem itens, não há ativo", () => {
    expect(moveActive(0, 0, "next")).toBe(-1);
    expect(moveActive(0, 0, "first")).toBe(-1);
  });
});
