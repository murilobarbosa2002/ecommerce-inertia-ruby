import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import SaveBar from "@/components/admin/save-bar/SaveBar";
import { type SaveBarProps } from "@/components/admin/save-bar/SaveBar.types";

function renderBar(overrides: Partial<SaveBarProps> = {}) {
  return render(
    <form>
      <SaveBar
        label="Salvar alterações"
        dirty={false}
        dirtyLabel="Alterações não salvas"
        cleanLabel="Tudo salvo"
        submitLabel="Salvar"
        savingLabel="Salvando…"
        discardLabel="Descartar"
        {...overrides}
      />
    </form>,
  );
}

describe("SaveBar", () => {
  it("é uma região nomeada", () => {
    renderBar();

    expect(
      screen.getByRole("region", { name: "Salvar alterações" }),
    ).toBeInTheDocument();
  });

  it("sem alterações, diz que está tudo salvo e o botão de salvar fica desabilitado", () => {
    renderBar();

    expect(screen.getByRole("status")).toHaveTextContent("Tudo salvo");
    expect(screen.getByRole("status")).toHaveAttribute(
      "data-save-state",
      "clean",
    );
    expect(screen.getByRole("button", { name: "Salvar" })).toBeDisabled();
  });

  it("com alterações, avisa 'não salvas' no status e habilita o salvar", () => {
    renderBar({ dirty: true });

    expect(screen.getByRole("status")).toHaveTextContent(
      "Alterações não salvas",
    );
    expect(screen.getByRole("status")).toHaveAttribute(
      "data-save-state",
      "dirty",
    );
    expect(screen.getByRole("button", { name: "Salvar" })).toBeEnabled();
  });

  it("o botão de salvar é do tipo submit, para enviar o formulário que a contém", () => {
    const onSubmit = vi.fn((event: { preventDefault: () => void }) => {
      event.preventDefault();
    });
    render(
      <form onSubmit={onSubmit}>
        <SaveBar
          label="Salvar alterações"
          dirty
          dirtyLabel="Alterações não salvas"
          cleanLabel="Tudo salvo"
          submitLabel="Salvar"
          savingLabel="Salvando…"
          discardLabel="Descartar"
        />
      </form>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Salvar" }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("salvando, mostra o verbo no gerúndio, fica ocupado e desabilitado", () => {
    renderBar({ dirty: true, saving: true });

    const submit = screen.getByRole("button", { name: "Salvando…" });
    expect(submit).toBeDisabled();
    expect(submit).toHaveAttribute("aria-busy", "true");
  });

  describe("Descartar", () => {
    it("só aparece com alterações e com onDiscard", () => {
      const { rerender } = renderBar({ dirty: false, onDiscard: vi.fn() });
      expect(screen.queryByRole("button", { name: "Descartar" })).toBeNull();

      rerender(
        <form>
          <SaveBar
            label="Salvar alterações"
            dirty
            dirtyLabel="x"
            cleanLabel="y"
            submitLabel="Salvar"
            savingLabel="Salvando…"
            discardLabel="Descartar"
          />
        </form>,
      );
      expect(screen.queryByRole("button", { name: "Descartar" })).toBeNull();
    });

    it("avisa o descarte ao clicar", async () => {
      const user = userEvent.setup();
      const onDiscard = vi.fn();
      renderBar({ dirty: true, onDiscard });

      await user.click(screen.getByRole("button", { name: "Descartar" }));

      expect(onDiscard).toHaveBeenCalledTimes(1);
    });

    it("não envia o formulário", async () => {
      const user = userEvent.setup();
      const onSubmit = vi.fn((event: { preventDefault: () => void }) => {
        event.preventDefault();
      });
      render(
        <form onSubmit={onSubmit}>
          <SaveBar
            label="Salvar alterações"
            dirty
            dirtyLabel="x"
            cleanLabel="y"
            submitLabel="Salvar"
            savingLabel="Salvando…"
            discardLabel="Descartar"
            onDiscard={vi.fn()}
          />
        </form>,
      );

      await user.click(screen.getByRole("button", { name: "Descartar" }));

      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  it("fica grudada na base da área rolável (sticky), nunca fixa sobre o conteúdo", () => {
    renderBar();

    const bar = screen.getByRole("region");
    expect(bar).toHaveClass("sticky", "bottom-0");
    expect(bar).not.toHaveClass("fixed");
  });
});
