import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { type ComponentType } from "react";
import { describe, expect, it } from "vitest";

import { ToastProvider as Provider } from "@/components/shared/toast/Toast";
import { designSystemEntries } from "@/pages/Admin/DesignSystem/registry";

function entry(id: string): ComponentType {
  const found = designSystemEntries.find((candidate) => candidate.id === id);
  if (!found) throw new Error(`Entrada "${id}" ausente do registro`);
  return found.component;
}

function renderEntry(id: string) {
  const Entry = entry(id);
  return render(
    <Provider>
      <Entry />
    </Provider>,
  );
}

describe("entradas interativas da galeria", () => {
  it("abre e fecha o diálogo", async () => {
    const user = userEvent.setup();
    renderEntry("dialog");

    await user.click(screen.getByRole("button", { name: "Abrir" }));
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByText("Título do diálogo")).toBeInTheDocument();

    await user.click(within(dialog).getByRole("button", { name: "Concluir" }));
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  it("abre o diálogo de confirmação nas duas variantes", async () => {
    const user = userEvent.setup();
    renderEntry("confirm-dialog");

    const [primary, danger] = screen.getAllByRole("button", { name: "Abrir" });
    await user.click(primary);
    await user.click(await screen.findByRole("button", { name: "Cancelar" }));
    await user.click(danger);

    expect(
      await screen.findByRole("button", { name: "Confirmar" }),
    ).toBeInTheDocument();
  });

  it("abre o menu suspenso com as ações", async () => {
    const user = userEvent.setup();
    renderEntry("dropdown-menu");

    await user.click(screen.getByRole("button", { name: "Ações do item" }));

    expect(
      await screen.findByRole("menuitem", { name: "Editar" }),
    ).toBeInTheDocument();
  });

  it("mostra o toast de aviso", async () => {
    const user = userEvent.setup();
    renderEntry("toast");

    await user.click(screen.getAllByRole("button", { name: "Mostrar" })[0]);

    expect(
      await screen.findByText("Alterações salvas com sucesso."),
    ).toBeInTheDocument();
  });

  it("ordena a tabela de dados pela coluna Nome", async () => {
    const user = userEvent.setup();
    renderEntry("data-table");

    await user.click(screen.getByRole("button", { name: /nome/i }));

    const rows = screen.getAllByRole("row");
    expect(within(rows[1]).getByText("Ana Costa")).toBeInTheDocument();
  });
});
