import { afterEach, describe, expect, it } from "vitest";

import quickActions from "@/config/quickActions";
import {
  activeShortcuts,
  findTarget,
  isEditableTarget,
  isModalOpen,
  isPrefix,
  optionsFor,
  sequenceKey,
  type ShortcutKeyEvent,
  type ShortcutPreferences,
} from "@/lib/shortcuts/shortcuts";

const ALL_PERMISSIONS = [
  "manage_admins",
  "manage_roles",
  "manage_store_settings",
  "view_audit_log",
];

function preferences(
  overrides: Partial<ShortcutPreferences> = {},
): ShortcutPreferences {
  return { enabled: true, bindings: {}, pinnedKeys: [], ...overrides };
}

function sequences(
  permissions: string[],
  prefs: ShortcutPreferences,
): string[] {
  return activeShortcuts(quickActions, permissions, prefs)
    .map((target) => `${target.action.key}=${target.sequence}`)
    .sort();
}

describe("activeShortcuts", () => {
  it("sem escolha da conta, vale só o que o card mostra por padrão, com as teclas padrão", () => {
    expect(sequences(ALL_PERMISSIONS, preferences())).toEqual([
      "new_admin=n a",
      "new_role=n p",
      "store_settings=g c",
    ]);
  });

  it("desativados, não há nenhum atalho", () => {
    expect(
      activeShortcuts(
        quickActions,
        ALL_PERMISSIONS,
        preferences({ enabled: false }),
      ),
    ).toEqual([]);
  });

  it("só as páginas fixadas têm atalho, e só com a permissão da página", () => {
    expect(
      sequences(
        ["manage_admins"],
        preferences({ pinnedKeys: ["admins", "roles", "dashboard"] }),
      ),
    ).toEqual(["admins=g a", "dashboard=g d"]);
  });

  it("usa a tecla salva no lugar da padrão", () => {
    expect(
      sequences(
        ["manage_admins"],
        preferences({
          pinnedKeys: ["new_admin"],
          bindings: { new_admin: "n x" },
        }),
      ),
    ).toEqual(["new_admin=n x"]);
  });

  it("página sem tecla (vazia) não tem atalho", () => {
    expect(
      sequences(
        ["manage_admins"],
        preferences({ pinnedKeys: ["new_admin"], bindings: { new_admin: "" } }),
      ),
    ).toEqual([]);
  });

  it("página sem permissão nunca tem atalho, mesmo fixada", () => {
    expect(
      sequences([], preferences({ pinnedKeys: ["new_admin", "audit_events"] })),
    ).toEqual([]);
  });
});

describe("busca de sequência", () => {
  const targets = activeShortcuts(quickActions, ALL_PERMISSIONS, preferences());

  it("reconhece os prefixos que existem", () => {
    expect(isPrefix(targets, "n")).toBe(true);
    expect(isPrefix(targets, "g")).toBe(true);
    expect(isPrefix(targets, "x")).toBe(false);
  });

  it("um prefixo sem nenhuma página não é prefixo", () => {
    expect(
      isPrefix(
        activeShortcuts(
          quickActions,
          ["manage_admins"],
          preferences({ pinnedKeys: ["new_admin"] }),
        ),
        "g",
      ),
    ).toBe(false);
  });

  it("acha a página de uma sequência e nenhuma para sequência desconhecida", () => {
    expect(findTarget(targets, "n", "a")?.action.key).toBe("new_admin");
    expect(findTarget(targets, "g", "c")?.action.key).toBe("store_settings");
    expect(findTarget(targets, "g", "a")).toBeUndefined();
  });

  it("lista as opções de um prefixo", () => {
    expect(optionsFor(targets, "n").map((target) => target.action.key)).toEqual(
      ["new_admin", "new_role"],
    );
  });
});

describe("isEditableTarget", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  function element(html: string): Element | null {
    document.body.innerHTML = html;

    return document.getElementById("alvo");
  }

  it.each([
    ["input de texto", "<input id='alvo' type='text'>"],
    ["input de busca", "<input id='alvo' type='search'>"],
    ["textarea", "<textarea id='alvo'></textarea>"],
    ["select", "<select id='alvo'></select>"],
    ["contenteditable", "<div id='alvo' contenteditable='true'>x</div>"],
    ["role textbox", "<div id='alvo' role='textbox'>x</div>"],
    ["role combobox", "<div id='alvo' role='combobox'>x</div>"],
    [
      "filho de um campo editável",
      "<div contenteditable='true'><span id='alvo'>x</span></div>",
    ],
  ])("%s é campo de digitação", (_name, html) => {
    expect(isEditableTarget(element(html))).toBe(true);
  });

  it.each([
    ["botão", "<button id='alvo'>x</button>"],
    ["link", "<a id='alvo' href='/'>x</a>"],
    ["caixa de seleção", "<input id='alvo' type='checkbox'>"],
    ["rádio", "<input id='alvo' type='radio'>"],
    ["corpo da página", "<p id='alvo'>x</p>"],
  ])("%s não é campo de digitação", (_name, html) => {
    expect(isEditableTarget(element(html))).toBe(false);
  });

  it("alvo que não é elemento nunca é campo", () => {
    expect(isEditableTarget(null)).toBe(false);
    expect(isEditableTarget(window)).toBe(false);
  });
});

describe("isModalOpen", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("detecta diálogo aberto", () => {
    document.body.innerHTML = "<div role='dialog'></div>";
    expect(isModalOpen(document)).toBe(true);
    document.body.innerHTML = "<div aria-modal='true'></div>";
    expect(isModalOpen(document)).toBe(true);
  });

  it("diálogo já fechando (só pela animação de saída) não conta como aberto", () => {
    document.body.innerHTML =
      "<div role='dialog' data-state='closed'></div><div aria-modal='true' data-state='closed'></div>";
    expect(isModalOpen(document)).toBe(false);
    document.body.innerHTML = "<div role='dialog' data-state='open'></div>";
    expect(isModalOpen(document)).toBe(true);
  });

  it("sem diálogo, devolve falso", () => {
    document.body.innerHTML = "<main></main>";
    expect(isModalOpen(document)).toBe(false);
  });
});

describe("sequenceKey", () => {
  const base: ShortcutKeyEvent = {
    key: "g",
    ctrlKey: false,
    metaKey: false,
    altKey: false,
    repeat: false,
    isComposing: false,
    defaultPrevented: false,
  };

  it("devolve a tecla em minúscula", () => {
    expect(sequenceKey(base)).toBe("g");
    expect(sequenceKey({ ...base, key: "G" })).toBe("g");
    expect(sequenceKey({ ...base, key: "7" })).toBe("7");
  });

  it.each([
    ["Ctrl", { ctrlKey: true }],
    ["Cmd", { metaKey: true }],
    ["Alt", { altKey: true }],
    ["repetição", { repeat: true }],
    ["composição", { isComposing: true }],
    ["evento já tratado", { defaultPrevented: true }],
  ])("ignora com %s", (_name, override) => {
    expect(sequenceKey({ ...base, ...override })).toBeNull();
  });

  it.each(["Enter", "Escape", "Shift", "ArrowDown", "?", " ", "ç"])(
    "ignora a tecla %j",
    (key) => {
      expect(sequenceKey({ ...base, key })).toBeNull();
    },
  );
});
