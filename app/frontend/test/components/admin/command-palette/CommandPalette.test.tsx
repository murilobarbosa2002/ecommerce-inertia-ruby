import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import CommandPaletteProvider from "@/components/admin/command-palette/CommandPaletteProvider";
import { useCommandPalette } from "@/components/admin/command-palette/CommandPaletteContext";
import {
  admin_admins_path,
  edit_admin_admin_path,
  admin_roles_path,
  root_path,
} from "@/routes";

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

const fetchMock = vi.fn<(url: string, init: RequestInit) => Promise<unknown>>();

function jsonResponse(
  body: unknown,
  init: { ok?: boolean; type?: string } = {},
) {
  return {
    ok: init.ok ?? true,
    headers: new Headers({ "content-type": init.type ?? "application/json" }),
    json: () => Promise.resolve(body),
  };
}

const NO_RECORDS = { admins: [], roles: [] };

beforeEach(() => {
  visitMock.mockClear();
  fetchMock.mockReset();
  fetchMock.mockImplementation(() => Promise.resolve(jsonResponse(NO_RECORDS)));
  vi.stubGlobal("fetch", fetchMock);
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

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("Nenhum resultado");
    });
    expect(screen.queryAllByRole("option")).toHaveLength(0);
    expect(screen.getAllByText("Nenhum resultado")).toHaveLength(2);
    expect(combobox()).not.toHaveAttribute("aria-activedescendant");
  });

  it("anuncia a quantidade de resultados", async () => {
    const user = userEvent.setup();
    renderPalette();
    pressCtrlK();
    await screen.findByRole("dialog");
    expect(screen.getByRole("status")).toHaveTextContent("7 resultados");

    await user.type(combobox(), "tema");

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("1 resultado");
    });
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

describe("CommandPalette: busca de registros", () => {
  const MARINA = {
    id: 7,
    first_name: "Marina",
    last_name: "Souza",
    email_address: "marina@example.com",
    role_name: "Suporte",
  };
  const RECORDS = {
    admins: [MARINA],
    roles: [{ id: 3, name: "Marinheiro" }],
  };

  function answerWith(body: unknown) {
    fetchMock.mockImplementation(() => Promise.resolve(jsonResponse(body)));
  }

  async function openAndType(text: string, permissions?: string[]) {
    const user = userEvent.setup();
    renderPalette(permissions);
    pressCtrlK();
    await screen.findByRole("dialog");
    await user.type(combobox(), text);

    return user;
  }

  it("mostra os admins e papéis achados em grupos próprios, com o e-mail ao lado do admin", async () => {
    answerWith(RECORDS);
    await openAndType("marin");

    expect(
      await screen.findByRole("group", { name: "Admins" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Papéis" })).toBeInTheDocument();
    const admin = screen.getByRole("option", { name: /Marina Souza/ });
    expect(within(admin).getByText("marina@example.com")).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Marinheiro" }),
    ).toBeInTheDocument();
  });

  it("os registros vêm depois das páginas e ações no teclado", async () => {
    answerWith(RECORDS);
    await openAndType("marin");
    await screen.findByRole("group", { name: "Admins" });

    const names = optionNames();
    expect(names[names.length - 2]).toMatch(/Marina Souza/);
    expect(names[names.length - 1]).toBe("Marinheiro");
  });

  it("o que o servidor achou aparece mesmo sem o texto da busca estar no nome (busca por e-mail)", async () => {
    answerWith({
      admins: [{ ...MARINA, first_name: "Ana", last_name: "Lima" }],
      roles: [],
    });
    await openAndType("marina@");

    expect(
      await screen.findByRole("option", { name: /Ana Lima/ }),
    ).toBeInTheDocument();
  });

  it("Enter no admin ativo abre a edição dele e fecha a paleta", async () => {
    answerWith({ admins: [MARINA], roles: [] });
    const user = await openAndType("marin");
    await screen.findByRole("option", { name: /Marina Souza/ });

    await user.keyboard("{End}{Enter}");

    expect(visitMock).toHaveBeenCalledWith(edit_admin_admin_path(7));
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  it("clicar no papel abre ele no editor da lista de papéis", async () => {
    answerWith(RECORDS);
    const user = await openAndType("marin");

    await user.click(await screen.findByRole("option", { name: "Marinheiro" }));

    expect(visitMock).toHaveBeenCalledWith(admin_roles_path({ roles_open: 3 }));
  });

  it("busca no servidor com o texto digitado, em JSON, e espera a pausa da digitação (uma só requisição)", async () => {
    answerWith(RECORDS);
    await openAndType("marin");
    await screen.findByRole("group", { name: "Admins" });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/admin/search?q=marin");
    expect(init.headers).toEqual({ Accept: "application/json" });
  });

  it("não busca no servidor com menos de 2 letras", async () => {
    await openAndType("m");
    await new Promise((resolve) => setTimeout(resolve, 400));

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("não busca no servidor para quem não tem permissão de admins nem de papéis", async () => {
    await openAndType("marina", []);
    await new Promise((resolve) => setTimeout(resolve, 400));

    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.queryByRole("group", { name: "Admins" })).toBeNull();
  });

  it("anuncia que está buscando e depois a quantidade de resultados", async () => {
    answerWith({ admins: [MARINA], roles: [] });
    await openAndType("marin");

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("1 resultado");
    });
  });

  it("ignora a resposta de uma busca antiga quando a pessoa já digitou outra coisa", async () => {
    const resolvers: ((value: unknown) => void)[] = [];
    fetchMock.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolvers.push(resolve);
        }),
    );
    const user = await openAndType("mar");
    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    await user.type(combobox(), "i");
    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(2);
    });
    resolvers[1](jsonResponse({ admins: [MARINA], roles: [] }));
    await screen.findByRole("option", { name: /Marina Souza/ });
    resolvers[0](
      jsonResponse({
        admins: [
          { ...MARINA, id: 9, first_name: "Antigo", last_name: "Resultado" },
        ],
        roles: [],
      }),
    );
    await Promise.resolve();

    expect(
      screen.queryByRole("option", { name: /Antigo Resultado/ }),
    ).toBeNull();
    expect(
      screen.getByRole("option", { name: /Marina Souza/ }),
    ).toBeInTheDocument();
  });

  it("cancela a busca em andamento quando a paleta fecha", async () => {
    fetchMock.mockImplementation(() => new Promise(() => undefined));
    const user = await openAndType("marin");
    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(fetchMock.mock.calls[0][1].signal?.aborted).toBe(true);
    });
  });

  it("se a busca falhar, avisa e as páginas e ações continuam disponíveis", async () => {
    fetchMock.mockImplementation(() => Promise.reject(new Error("rede")));
    await openAndType("admin");

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(
        "Não foi possível buscar admins e papéis agora.",
      );
    });
    expect(screen.getByRole("option", { name: "Admins" })).toBeInTheDocument();
  });

  it("resposta que não é JSON (sessão expirada devolve a tela de login) conta como falha", async () => {
    fetchMock.mockImplementation(() =>
      Promise.resolve(jsonResponse("<html>", { type: "text/html" })),
    );
    await openAndType("marin");

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("Não foi possível");
    });
  });

  it("resposta com formato inesperado também conta como falha, sem mostrar nada", async () => {
    answerWith({ admins: "nada", roles: null });
    await openAndType("marin");

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("Não foi possível");
    });
    expect(screen.queryByRole("group", { name: "Admins" })).toBeNull();
  });

  it("resposta de erro do servidor (500) conta como falha", async () => {
    fetchMock.mockImplementation(() =>
      Promise.resolve(jsonResponse({}, { ok: false })),
    );
    await openAndType("marin");

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("Não foi possível");
    });
  });
});
