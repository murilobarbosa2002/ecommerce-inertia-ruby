import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import QuickActions from "@/components/admin/quick-actions/QuickActions";

const { routerPatchMock } = vi.hoisted(() => ({ routerPatchMock: vi.fn() }));

vi.mock("@inertiajs/react", () => ({ router: { patch: routerPatchMock } }));

const defaultShortcuts = { enabled: true, bindings: {} };

function renderActions(
  props: Partial<React.ComponentProps<typeof QuickActions>> = {},
) {
  return render(
    <QuickActions
      permissions={["manage_admins", "manage_roles", "manage_store_settings"]}
      quickActionKeys={[]}
      shortcuts={defaultShortcuts}
      {...props}
    />,
  );
}

async function openDialog(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole("button", { name: "Configurar atalhos" }));
}

describe("QuickActions", () => {
  beforeEach(() => {
    routerPatchMock.mockClear();
  });

  it("mostra o estado vazio quando o admin não tem permissão pra nenhuma ação", () => {
    render(
      <QuickActions
        permissions={[]}
        quickActionKeys={[]}
        shortcuts={defaultShortcuts}
      />,
    );

    expect(screen.getByText("Nenhum atalho disponível")).toBeInTheDocument();
  });

  it("sem permissão especial ainda dá para configurar: Painel e Meu perfil não exigem nenhuma", () => {
    render(
      <QuickActions
        permissions={[]}
        quickActionKeys={[]}
        shortcuts={defaultShortcuts}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Configurar atalhos" }),
    ).toBeInTheDocument();
  });

  it("mostra todas as ações permitidas quando o admin nunca configurou nada ([])", () => {
    render(
      <QuickActions
        permissions={["manage_admins", "manage_roles"]}
        quickActionKeys={[]}
        shortcuts={defaultShortcuts}
      />,
    );

    expect(
      screen.getByRole("link", { name: "Novo admin" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Novo papel" }),
    ).toBeInTheDocument();
  });

  it("mostra só as ações escolhidas, mesmo tendo permissão pra mais", () => {
    render(
      <QuickActions
        permissions={["manage_admins", "manage_roles"]}
        quickActionKeys={["new_admin"]}
        shortcuts={defaultShortcuts}
      />,
    );

    expect(
      screen.getByRole("link", { name: "Novo admin" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Novo papel" }),
    ).not.toBeInTheDocument();
  });

  it("nunca mostra uma ação escolhida se o admin perdeu a permissão dela depois", () => {
    render(
      <QuickActions
        permissions={["manage_admins"]}
        quickActionKeys={["new_admin", "new_role"]}
        shortcuts={defaultShortcuts}
      />,
    );

    expect(
      screen.queryByRole("link", { name: "Novo papel" }),
    ).not.toBeInTheDocument();
  });

  it("salva as chaves escolhidas via PATCH /admin/quick_actions", async () => {
    const user = userEvent.setup();
    render(
      <QuickActions
        permissions={["manage_admins", "manage_roles"]}
        quickActionKeys={["new_admin"]}
        shortcuts={defaultShortcuts}
      />,
    );

    await user.click(
      screen.getByRole("button", { name: "Configurar atalhos" }),
    );

    expect(
      screen.queryByRole("checkbox", { name: "Configurações da loja" }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("checkbox", { name: "Novo papel" }));
    await user.click(screen.getByRole("button", { name: "Salvar" }));

    expect(routerPatchMock).toHaveBeenCalledWith(
      "/admin/quick_actions",
      {
        quick_action_keys: ["new_admin", "new_role"],
        shortcut_bindings: { new_admin: "n a", new_role: "n p" },
        keyboard_shortcuts_enabled: true,
      },
      expect.objectContaining({
        onFinish: expect.any(Function) as () => void,
      }),
    );
  });

  it("cancelar fecha o diálogo sem salvar nada", async () => {
    const user = userEvent.setup();
    render(
      <QuickActions
        permissions={["manage_admins", "manage_roles"]}
        quickActionKeys={["new_admin"]}
        shortcuts={defaultShortcuts}
      />,
    );

    await user.click(
      screen.getByRole("button", { name: "Configurar atalhos" }),
    );
    await user.click(screen.getByRole("checkbox", { name: "Novo papel" }));
    await user.click(screen.getByRole("button", { name: "Cancelar" }));

    expect(routerPatchMock).not.toHaveBeenCalled();
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  it("sem escolha da conta, mostra só as páginas padrão do catálogo (e não todas)", () => {
    renderActions({
      permissions: [
        "manage_admins",
        "manage_roles",
        "manage_store_settings",
        "view_audit_log",
      ],
    });

    for (const name of ["Novo admin", "Novo papel", "Configurações da loja"]) {
      expect(screen.getByRole("link", { name })).toBeInTheDocument();
    }
    for (const name of [
      "Painel",
      "Admins",
      "Papéis",
      "Auditoria",
      "Meu perfil",
    ]) {
      expect(screen.queryByRole("link", { name })).not.toBeInTheDocument();
    }
  });

  it("mostra uma página fixada de navegação, com a permissão dela", () => {
    renderActions({
      permissions: ["manage_admins", "view_audit_log"],
      quickActionKeys: ["admins", "audit_events", "profile", "dashboard"],
    });

    for (const name of ["Admins", "Auditoria", "Meu perfil", "Painel"]) {
      expect(screen.getByRole("link", { name })).toBeInTheDocument();
    }
  });

  it("mostra a tecla padrão de cada página ao lado do nome", () => {
    const { container } = renderActions();

    const keys = [...container.querySelectorAll("[data-shortcut-key]")].map(
      (element) => element.textContent,
    );
    expect(keys).toEqual(["N A", "N P", "G C"]);
  });

  it("mostra a tecla personalizada no lugar da padrão", () => {
    const { container } = renderActions({
      shortcuts: { enabled: true, bindings: { new_admin: "n x" } },
    });

    const keys = [...container.querySelectorAll("[data-shortcut-key]")].map(
      (element) => element.textContent,
    );
    expect(keys).toEqual(["N X", "N P", "G C"]);
  });

  it("não mostra tecla para a página que ficou sem ela", () => {
    const { container } = renderActions({
      shortcuts: { enabled: true, bindings: { new_admin: "" } },
    });

    const keys = [...container.querySelectorAll("[data-shortcut-key]")].map(
      (element) => element.textContent,
    );
    expect(keys).toEqual(["N P", "G C"]);
  });

  it("não mostra nenhuma tecla com os atalhos desativados", () => {
    const { container } = renderActions({
      shortcuts: { enabled: false, bindings: {} },
    });

    expect(container.querySelector("[data-shortcut-key]")).toBeNull();
  });

  it("o selo da tecla não entra no nome acessível do link", () => {
    renderActions();

    expect(
      screen.getByRole("link", { name: "Novo admin" }),
    ).toBeInTheDocument();
  });

  it("no diálogo, cada página que exige permissão mostra a permissão em mono", async () => {
    const user = userEvent.setup();
    renderActions();
    await openDialog(user);

    const badges = Array.from(
      document.querySelectorAll("[data-permission-badge]"),
    ).map((badge) => badge.textContent);

    expect(badges).toContain("manage_admins");
    expect(badges).toContain("manage_store_settings");
  });

  it("no diálogo, cada página escolhida mostra o prefixo e a tecla atual", async () => {
    const user = userEvent.setup();
    renderActions();
    await openDialog(user);

    expect(
      screen.getByRole("textbox", {
        name: "Tecla do atalho de Novo admin",
      }),
    ).toHaveValue("a");
    expect(
      screen.getByRole("textbox", {
        name: "Tecla do atalho de Configurações da loja",
      }),
    ).toHaveValue("c");
    expect(
      screen.queryByRole("textbox", { name: "Tecla do atalho de Admins" }),
    ).toBeNull();
  });

  it("troca a tecla de uma página e salva a sequência com o prefixo da página", async () => {
    const user = userEvent.setup();
    renderActions();
    await openDialog(user);

    const field = screen.getByRole("textbox", {
      name: "Tecla do atalho de Configurações da loja",
    });
    await user.clear(field);
    await user.type(field, "S");
    await user.click(screen.getByRole("button", { name: "Salvar" }));

    expect(routerPatchMock).toHaveBeenCalledWith(
      "/admin/quick_actions",
      {
        quick_action_keys: ["new_admin", "new_role", "store_settings"],
        shortcut_bindings: {
          new_admin: "n a",
          new_role: "n p",
          store_settings: "g s",
        },
        keyboard_shortcuts_enabled: true,
      },
      expect.anything(),
    );
  });

  it("limpar a tecla salva a página sem tecla", async () => {
    const user = userEvent.setup();
    renderActions();
    await openDialog(user);

    await user.clear(
      screen.getByRole("textbox", { name: "Tecla do atalho de Novo papel" }),
    );
    await user.click(screen.getByRole("button", { name: "Salvar" }));

    expect(routerPatchMock).toHaveBeenCalledWith(
      "/admin/quick_actions",
      expect.objectContaining({
        shortcut_bindings: expect.objectContaining({ new_role: "" }) as object,
      }),
      expect.anything(),
    );
  });

  it("ignora caractere que não é letra nem dígito e guarda só a última tecla digitada", async () => {
    const user = userEvent.setup();
    renderActions();
    await openDialog(user);

    const field = screen.getByRole("textbox", {
      name: "Tecla do atalho de Novo admin",
    });
    await user.clear(field);
    await user.type(field, "!");
    expect(field).toHaveValue("");
    await user.type(field, "xz");
    expect(field).toHaveValue("z");
  });

  it("avisa e bloqueia o salvar quando duas páginas ficam com a mesma tecla", async () => {
    const user = userEvent.setup();
    renderActions({
      quickActionKeys: ["new_admin", "new_role"],
    });
    await openDialog(user);

    const field = screen.getByRole("textbox", {
      name: "Tecla do atalho de Novo papel",
    });
    await user.clear(field);
    await user.type(field, "a");

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Duas páginas estão com a mesma tecla",
    );
    expect(screen.getByRole("button", { name: "Salvar" })).toBeDisabled();

    await user.clear(field);
    await user.type(field, "r");
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByRole("button", { name: "Salvar" })).toBeEnabled();
  });

  it("a mesma letra em páginas de prefixos diferentes não é conflito (G A e N A)", async () => {
    const user = userEvent.setup();
    renderActions({
      permissions: ["manage_admins"],
      quickActionKeys: ["new_admin", "admins"],
    });
    await openDialog(user);

    expect(
      screen.getByRole("textbox", { name: "Tecla do atalho de Novo admin" }),
    ).toHaveValue("a");
    expect(
      screen.getByRole("textbox", { name: "Tecla do atalho de Admins" }),
    ).toHaveValue("a");
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByRole("button", { name: "Salvar" })).toBeEnabled();
  });

  it("tirar a página do card tira a tecla dela do que é salvo", async () => {
    const user = userEvent.setup();
    renderActions();
    await openDialog(user);

    await user.click(screen.getByRole("checkbox", { name: "Novo papel" }));
    await user.click(screen.getByRole("button", { name: "Salvar" }));

    const [, payload] = routerPatchMock.mock.calls[0] as [
      string,
      {
        quick_action_keys: string[];
        shortcut_bindings: Record<string, string>;
      },
    ];
    expect(payload.quick_action_keys).not.toContain("new_role");
    expect(payload.shortcut_bindings).not.toHaveProperty("new_role");
  });

  it("o interruptor geral desativa os atalhos e esconde os campos de tecla", async () => {
    const user = userEvent.setup();
    renderActions();
    await openDialog(user);

    await user.click(
      screen.getByRole("switch", { name: "Atalhos de teclado" }),
    );

    expect(
      screen.queryByRole("textbox", { name: /Tecla do atalho/ }),
    ).toBeNull();
    await user.click(screen.getByRole("button", { name: "Salvar" }));
    expect(routerPatchMock).toHaveBeenCalledWith(
      "/admin/quick_actions",
      expect.objectContaining({ keyboard_shortcuts_enabled: false }),
      expect.anything(),
    );
  });

  it("o diálogo abre com o interruptor no estado salvo da conta", async () => {
    const user = userEvent.setup();
    renderActions({ shortcuts: { enabled: false, bindings: {} } });
    await openDialog(user);

    expect(
      screen.getByRole("switch", { name: "Atalhos de teclado" }),
    ).not.toBeChecked();
  });

  it("o diálogo de atalhos usa a largura larga, pra o nome e o selo caberem lado a lado", async () => {
    const user = userEvent.setup();
    renderActions();
    await openDialog(user);

    expect(await screen.findByRole("dialog")).toHaveClass("max-w-lg");
  });
});
