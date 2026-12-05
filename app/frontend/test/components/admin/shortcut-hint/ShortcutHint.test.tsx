import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ShortcutHint from "@/components/admin/shortcut-hint/ShortcutHint";
import quickActions from "@/config/quickActions";
import { activeShortcuts, optionsFor } from "@/lib/shortcuts/shortcuts";

const targets = activeShortcuts(
  quickActions,
  ["manage_admins", "manage_roles", "manage_store_settings"],
  { enabled: true, bindings: {}, pinnedKeys: [] },
);

describe("ShortcutHint", () => {
  it("é uma região de status, vazia e escondida sem prefixo", () => {
    render(<ShortcutHint prefix={null} options={[]} />);

    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("data-shortcut-hint", "hidden");
    expect(status).toBeEmptyDOMElement();
  });

  it("com o prefixo, mostra a tecla líder e as opções com o nome de cada página", () => {
    render(<ShortcutHint prefix="n" options={optionsFor(targets, "n")} />);

    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("data-shortcut-hint", "visible");
    expect(status).toHaveTextContent("Novo admin");
    expect(status).toHaveTextContent("Novo papel");
    expect(
      [...status.querySelectorAll("kbd")].map((k) => k.textContent),
    ).toEqual(["n", "a", "p"]);
  });

  it("mostra só as opções do prefixo recebido", () => {
    render(<ShortcutHint prefix="g" options={optionsFor(targets, "g")} />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Configurações da loja",
    );
    expect(screen.queryByText("Novo admin")).toBeNull();
  });

  it("prefixo sem opção fica escondido", () => {
    render(<ShortcutHint prefix="g" options={[]} />);

    expect(screen.getByRole("status")).toHaveAttribute(
      "data-shortcut-hint",
      "hidden",
    );
  });
});
