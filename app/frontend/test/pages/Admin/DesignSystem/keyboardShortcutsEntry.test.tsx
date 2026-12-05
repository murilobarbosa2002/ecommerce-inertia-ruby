import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import KeyboardShortcutsEntry from "@/pages/Admin/DesignSystem/entries/motion/KeyboardShortcutsEntry";
import { designSystemEntries } from "@/pages/Admin/DesignSystem/registry";

describe("entrada dos atalhos de teclado na galeria", () => {
  it("está registrada no grupo de movimento", () => {
    const entry = designSystemEntries.find(
      ({ id }) => id === "keyboard-shortcuts",
    );

    expect(entry?.group).toBe("motion");
    expect(entry?.component).toBe(KeyboardShortcutsEntry);
  });

  it("mostra a dica dos dois prefixos e o selo da tecla no botão", () => {
    const { container } = render(<KeyboardShortcutsEntry />);

    const hints = screen.getAllByRole("status");
    expect(hints).toHaveLength(2);
    for (const hint of hints) {
      expect(hint).toHaveAttribute("data-shortcut-hint", "visible");
    }
    expect(hints[0]).toHaveTextContent("Configurações da loja");
    expect(hints[1]).toHaveTextContent("Novo papel");
    expect(container.querySelector("[data-shortcut-badge]")).toHaveTextContent(
      "N A",
    );
  });
});
