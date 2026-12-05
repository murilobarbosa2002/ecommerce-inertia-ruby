import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { CommandPaletteContext } from "@/components/admin/command-palette/CommandPaletteContext";
import CommandPaletteEntry from "@/pages/Admin/DesignSystem/entries/motion/CommandPaletteEntry";
import { designSystemEntries } from "@/pages/Admin/DesignSystem/registry";

describe("entrada da paleta de comandos na galeria", () => {
  it("está registrada no grupo de movimento", () => {
    const entry = designSystemEntries.find(
      ({ id }) => id === "command-palette",
    );

    expect(entry?.group).toBe("motion");
    expect(entry?.component).toBe(CommandPaletteEntry);
  });

  it("o botão abre a paleta", async () => {
    const user = userEvent.setup();
    const setOpen = vi.fn<(open: boolean) => void>();
    render(
      <CommandPaletteContext.Provider value={{ open: false, setOpen }}>
        <CommandPaletteEntry />
      </CommandPaletteContext.Provider>,
    );

    await user.click(
      screen.getByRole("button", { name: "Abrir a paleta de comandos" }),
    );

    expect(setOpen).toHaveBeenCalledWith(true);
  });
});
