import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import CommandPaletteProvider from "@/components/admin/command-palette/CommandPaletteProvider";
import { useCommandPalette } from "@/components/admin/command-palette/CommandPaletteContext";
import { admin_admins_path, root_path } from "@/routes";

const { visitMock, pageProps } = vi.hoisted(() => ({
  visitMock: vi.fn(),
  pageProps: { current_admin_permissions: [] as string[] },
}));

vi.mock("@inertiajs/react", () => ({
  router: { visit: visitMock },
  usePage: () => ({ props: pageProps }),
}));

function Opener() {
  const { setOpen } = useCommandPalette();

  return (
    <button
      type="button"
      onClick={() => {
        setOpen(true);
      }}
    >
      Abrir
    </button>
  );
}

function renderPalette(permissions = ["manage_admins", "manage_roles"]) {
  pageProps.current_admin_permissions = permissions;

  return render(
    <CommandPaletteProvider>
      <Opener />
      <input aria-label="campo" />
    </CommandPaletteProvider>,
  );
}

function pressCtrlK(init: KeyboardEventInit = { ctrlKey: true }) {
  act(() => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", { key: "k", bubbles: true, ...init }),
    );
  });
}

function combobox() {
  return screen.getByRole("combobox", { name: "Paleta de comandos" });
}

function optionNames() {
  return screen.getAllByRole("option").map((option) => option.textContent);
}

beforeEach(() => {
  visitMock.mockClear();
  document.documentElement.classList.remove("dark");
});

describe("CommandPalette: abrir e fechar", () => {
  it("fica fechada até ser aberta", () => {
    renderPalette();

    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("Ctrl K e Cmd K abrem, e o foco vai para o campo de busca", async () => {
    const { unmount } = renderPalette();
    pressCtrlK();

    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    await waitFor(() => {
      expect(combobox()).toHaveFocus();
    });
    unmount();

    renderPalette();
    pressCtrlK({ metaKey: true });
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  });

  it("o mesmo atalho com a paleta aberta fecha", async () => {
    renderPalette();
    pressCtrlK();
    await screen.findByRole("dialog");

    pressCtrlK();

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  it("Esc fecha", async () => {
    const user = userEvent.setup();
    renderPalette();
    pressCtrlK();
    await screen.findByRole("dialog");

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  it("abre mesmo com o foco dentro de um campo de texto", async () => {
    renderPalette();
    screen.getByLabelText("campo").focus();

    pressCtrlK();

    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  });

  it.each([
    ["só a tecla K", {}],
    ["com Alt", { ctrlKey: true, altKey: true }],
    ["com Shift", { ctrlKey: true, shiftKey: true }],
    ["segurada", { ctrlKey: true, repeat: true }],
  ])("não abre com %s", (_name, init) => {
    renderPalette();

    pressCtrlK(init);

    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("não abre por cima de outro diálogo", () => {
    renderPalette();
    const other = document.createElement("div");
    other.setAttribute("role", "dialog");
    document.body.append(other);

    try {
      pressCtrlK();

      expect(document.querySelectorAll("[role='dialog']")).toHaveLength(1);
    } finally {
      other.remove();
    }
  });

  it("ao fechar, devolve o foco ao elemento que estava focado ao abrir", async () => {
    const user = userEvent.setup();
    renderPalette();
    const opener = screen.getByRole("button", { name: "Abrir" });
    opener.focus();
    pressCtrlK();
    await screen.findByRole("dialog");

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(opener).toHaveFocus();
    });
  });

  it("abre pelo contexto (o botão de busca da barra lateral)", async () => {
    const user = userEvent.setup();
    renderPalette();

    await user.click(screen.getByRole("button", { name: "Abrir" }));

    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  });

  it("reabre com a busca limpa", async () => {
    const user = userEvent.setup();
    renderPalette();
    pressCtrlK();
    await screen.findByRole("dialog");
    await user.type(combobox(), "adm");
    pressCtrlK();
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });

    pressCtrlK();

    await screen.findByRole("dialog");
    expect(combobox()).toHaveValue("");
  });
});

describe("CommandPalette: itens e permissão", () => {
  it("lista os grupos Ir para e Ações com os itens que a conta pode usar", async () => {
    renderPalette(["manage_admins", "manage_roles"]);
    pressCtrlK();
    await screen.findByRole("dialog");

    expect(optionNames()).toEqual([
      "Painel",
      "Admins",
      "Papéis",
      "Meu perfil",
      "Novo admin",
      "Novo papel",
      "Alternar tema",
    ]);
    expect(screen.getByRole("group", { name: "Ir para" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Ações" })).toBeInTheDocument();
  });

  it("nunca mostra o que a permissão da conta não abre", async () => {
    renderPalette([]);
    pressCtrlK();
    await screen.findByRole("dialog");

    expect(optionNames()).toEqual(["Painel", "Meu perfil", "Alternar tema"]);
    for (const name of ["Admins", "Papéis", "Auditoria", "Novo admin"]) {
      expect(screen.queryByRole("option", { name })).toBeNull();
    }
  });
});

describe("CommandPalette: busca e teclado", () => {
  it("filtra pelo que se digita, sem diferenciar acento nem maiúscula", async () => {
    const user = userEvent.setup();
    renderPalette(["manage_roles", "manage_store_settings"]);
    pressCtrlK();
    await screen.findByRole("dialog");

    await user.type(combobox(), "PAPEIS");

    expect(optionNames()).toEqual(["Papéis", "Novo papel"].slice(0, 1));
  });

  it("esconde o grupo que ficou sem itens", async () => {
    const user = userEvent.setup();
    renderPalette();
    pressCtrlK();
    await screen.findByRole("dialog");

    await user.type(combobox(), "tema");

    expect(optionNames()).toEqual(["Alternar tema"]);
    expect(screen.queryByRole("group", { name: "Ir para" })).toBeNull();
    expect(screen.getByRole("group", { name: "Ações" })).toBeInTheDocument();
  });

  it("sem resultado, mostra a mensagem e anuncia nenhum resultado", async () => {
    const user = userEvent.setup();
    renderPalette();
    pressCtrlK();
    await screen.findByRole("dialog");

    await user.type(combobox(), "zzzz");

    expect(screen.queryAllByRole("option")).toHaveLength(0);
    expect(screen.getAllByText("Nenhum resultado")).toHaveLength(2);
    expect(screen.getByRole("status")).toHaveTextContent("Nenhum resultado");
    expect(combobox()).not.toHaveAttribute("aria-activedescendant");
  });

  it("anuncia a quantidade de resultados", async () => {
    const user = userEvent.setup();
    renderPalette();
    pressCtrlK();
    await screen.findByRole("dialog");
    expect(screen.getByRole("status")).toHaveTextContent("7 resultados");

    await user.type(combobox(), "tema");

    expect(screen.getByRole("status")).toHaveTextContent("1 resultado");
  });

  it("o primeiro item começa ativo e as setas movem o ativo, dando a volta", async () => {
    const user = userEvent.setup();
    renderPalette(["manage_admins"]);
    pressCtrlK();
    await screen.findByRole("dialog");
    const selected = () =>
      screen
        .getAllByRole("option")
        .find((option) => option.getAttribute("aria-selected") === "true")
        ?.textContent;

    expect(selected()).toBe("Painel");
    expect(combobox().getAttribute("aria-activedescendant")).toBe(
      screen.getAllByRole("option")[0].id,
    );

    await user.keyboard("{ArrowDown}");
    expect(selected()).toBe("Admins");
    await user.keyboard("{ArrowUp}{ArrowUp}");
    expect(selected()).toBe("Alternar tema");
    await user.keyboard("{Home}");
    expect(selected()).toBe("Painel");
    await user.keyboard("{End}");
    expect(selected()).toBe("Alternar tema");
  });

  it("digitar volta o ativo para o primeiro resultado", async () => {
    const user = userEvent.setup();
    renderPalette(["manage_admins"]);
    pressCtrlK();
    await screen.findByRole("dialog");
    await user.keyboard("{End}");

    await user.type(combobox(), "a");

    expect(screen.getAllByRole("option")[0]).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("o campo segue o padrão combobox com lista associada", async () => {
    renderPalette();
    pressCtrlK();
    await screen.findByRole("dialog");

    const listbox = screen.getByRole("listbox", {
      name: "Paleta de comandos",
    });
    expect(combobox()).toHaveAttribute("aria-expanded", "true");
    expect(combobox()).toHaveAttribute("aria-controls", listbox.id);
    expect(combobox()).toHaveAttribute("aria-autocomplete", "list");
    expect(within(listbox).getAllByRole("option").length).toBeGreaterThan(0);
  });
});

describe("CommandPalette: executar", () => {
  it("Enter vai para a página do item ativo e fecha", async () => {
    const user = userEvent.setup();
    renderPalette(["manage_admins"]);
    pressCtrlK();
    await screen.findByRole("dialog");

    await user.keyboard("{ArrowDown}{Enter}");

    expect(visitMock).toHaveBeenCalledWith(admin_admins_path());
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  it("clicar num item executa", async () => {
    const user = userEvent.setup();
    renderPalette();
    pressCtrlK();
    await screen.findByRole("dialog");

    await user.click(screen.getByRole("option", { name: "Painel" }));

    expect(visitMock).toHaveBeenCalledWith(root_path());
  });

  it("o item de tema alterna o tema em vez de navegar", async () => {
    const user = userEvent.setup();
    renderPalette();
    pressCtrlK();
    await screen.findByRole("dialog");

    await user.click(screen.getByRole("option", { name: "Alternar tema" }));

    expect(visitMock).not.toHaveBeenCalled();
    await waitFor(() => {
      expect(document.documentElement.classList.contains("dark")).toBe(true);
    });
  });

  it("Enter sem resultado não faz nada", async () => {
    const user = userEvent.setup();
    renderPalette();
    pressCtrlK();
    await screen.findByRole("dialog");
    await user.type(combobox(), "zzzz");

    await user.keyboard("{Enter}");

    expect(visitMock).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("passar o mouse sobre um item o torna o ativo", async () => {
    const user = userEvent.setup();
    renderPalette(["manage_admins"]);
    pressCtrlK();
    await screen.findByRole("dialog");

    await user.hover(screen.getByRole("option", { name: "Admins" }));

    expect(screen.getByRole("option", { name: "Admins" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });
});
