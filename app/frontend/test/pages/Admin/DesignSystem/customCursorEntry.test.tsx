import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import CustomCursorEntry from "@/pages/Admin/DesignSystem/entries/motion/CustomCursorEntry";
import { designSystemEntries } from "@/pages/Admin/DesignSystem/registry";

describe("entrada do cursor personalizado na galeria", () => {
  it("está registrada no grupo de movimento", () => {
    const entry = designSystemEntries.find(({ id }) => id === "custom-cursor");

    expect(entry?.group).toBe("motion");
    expect(entry?.component).toBe(CustomCursorEntry);
  });

  it("mostra os quatro estados do desenho e o campo de texto com cursor nativo", () => {
    const { container } = render(<CustomCursorEntry />);

    const hosts = [
      ...container.querySelectorAll<HTMLElement>("[data-cursor-host]"),
    ];
    expect(
      hosts.map((host) => [host.dataset.target, "down" in host.dataset]),
    ).toEqual([
      ["default", false],
      ["hot", false],
      ["default", true],
      ["hot", true],
    ]);
    for (const host of hosts) {
      expect(host).toHaveAttribute("aria-hidden", "true");
      expect(host.querySelector("[data-cursor-ring]")).not.toBeNull();
      expect(host.querySelector("[data-cursor-dot]")).not.toBeNull();
    }
    expect(
      screen.getByRole("textbox", { name: "Sobre campo de texto" }),
    ).toBeInTheDocument();
  });
});
