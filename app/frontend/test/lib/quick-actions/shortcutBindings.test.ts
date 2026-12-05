import { Home } from "lucide-react";
import { describe, expect, it } from "vitest";

import { type QuickAction } from "@/lib/quick-actions/quickActions.types";
import {
  buildSequence,
  conflictingKeys,
  effectiveBindings,
  formatSequence,
  isValidShortcutKey,
  keyOfSequence,
  sequencePrefix,
} from "@/lib/quick-actions/shortcutBindings";

function action(
  key: string,
  kind: QuickAction["kind"],
  defaultKey: string,
): QuickAction {
  return {
    key,
    labelKey: "admin.dashboard.show.quickActions.newAdmin",
    icon: Home,
    href: () => "/",
    kind,
    defaultKey,
  };
}

const newAdmin = action("new_admin", "new", "a");
const admins = action("admins", "go", "a");
const roles = action("roles", "go", "p");

describe("isValidShortcutKey", () => {
  it.each(["a", "z", "0", "9"])("aceita %s", (key) => {
    expect(isValidShortcutKey(key)).toBe(true);
  });

  it.each(["", "A", "ab", "!", " ", "ç", "1a"])("recusa %j", (key) => {
    expect(isValidShortcutKey(key)).toBe(false);
  });
});

describe("sequência", () => {
  it("o prefixo é g para ir a uma página e n para criar", () => {
    expect(sequencePrefix(admins)).toBe("g");
    expect(sequencePrefix(newAdmin)).toBe("n");
  });

  it("monta, lê e formata a sequência", () => {
    expect(buildSequence(admins, "x")).toBe("g x");
    expect(buildSequence(newAdmin, "7")).toBe("n 7");
    expect(keyOfSequence("g x")).toBe("x");
    expect(keyOfSequence("")).toBe("");
    expect(keyOfSequence(undefined)).toBe("");
    expect(formatSequence("g x")).toBe("G X");
  });
});

describe("effectiveBindings", () => {
  it("usa a tecla padrão da página que nunca foi configurada", () => {
    expect(effectiveBindings([admins, newAdmin], {})).toEqual({
      admins: "g a",
      new_admin: "n a",
    });
  });

  it("usa a sequência salva, inclusive a vazia (página sem tecla)", () => {
    expect(
      effectiveBindings([admins, roles], { admins: "g x", roles: "" }),
    ).toEqual({ admins: "g x", roles: "" });
  });
});

describe("conflictingKeys", () => {
  it("devolve as páginas que dividem a mesma sequência", () => {
    expect(
      conflictingKeys([admins, roles], { admins: "p", roles: "p" }).sort(),
    ).toEqual(["admins", "roles"]);
  });

  it("a mesma letra com prefixos diferentes não conflita", () => {
    expect(
      conflictingKeys([admins, newAdmin], { admins: "a", new_admin: "a" }),
    ).toEqual([]);
  });

  it("página sem tecla nunca conflita", () => {
    expect(conflictingKeys([admins, roles], { admins: "", roles: "" })).toEqual(
      [],
    );
  });
});
