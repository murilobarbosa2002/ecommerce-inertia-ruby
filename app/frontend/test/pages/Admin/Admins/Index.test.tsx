import { render, screen, within, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { type AdminsIndexProps } from "@/pages/Admin/Admins/Index.types";
import AdminsIndex from "@/pages/Admin/Admins/Index";
import { edit_admin_admin_path, new_admin_admin_path } from "@/routes";

const { routerReloadMock, routerPostMock, usePageMock } = vi.hoisted(() => ({
  routerReloadMock: vi.fn(),
  routerPostMock: vi.fn(),
  usePageMock: vi.fn(() => ({
    props: {
      current_admin_permissions: ["manage_admins", "reset_two_factor"],
      current_admin_two_factor_enabled: true,
      current_admin_id: 999,
    },
    component: "test",
  })),
}));

vi.mock("@inertiajs/react", () => ({
  Head: () => null,
  Link: "a",
  router: { delete: vi.fn(), post: routerPostMock, reload: routerReloadMock },
  usePage: usePageMock,
}));

function desktopTable() {
  return screen.getByRole("table");
}

const baseProps: AdminsIndexProps = {
  admins: {
    records: [
      {
        id: 1,
        email_address: "dono@example.com",
        first_name: "Ana",
        last_name: "Dona",
        phone: "11988887777",
        role_id: 1,
        role_name: "owner",
        two_factor_enabled: true,
        locked: false,
        last_login_at: new Date(Date.now() - 2 * 3_600_000).toISOString(),
      },
      {
        id: 2,
        email_address: "suporte@example.com",
        first_name: "Bruno",
        last_name: "Suporte",
        phone: null,
        role_id: 2,
        role_name: "suporte",
        two_factor_enabled: false,
        locked: true,
        last_login_at: null,
      },
    ],
    page: 1,
    total_pages: 1,
    total_count: 2,
  },
  counts: { all: 5, active: 4, blocked: 1, no_two_factor: 2, two_factor: 3 },
  roles: [
    { id: 1, name: "owner" },
    { id: 2, name: "suporte" },
  ],
  open_admin_id: null,
  activity: null,
};

function renderIndex(overrides: Partial<AdminsIndexProps> = {}) {
  return render(<AdminsIndex {...baseProps} {...overrides} />);
}

describe("Admin/Admins/Index", () => {
  beforeEach(() => {
    routerReloadMock.mockReset();
    routerReloadMock.mockImplementation(
      (options: { onFinish?: () => void }) => {
        options.onFinish?.();
      },
    );
  });

  it("lista os admins com nome, e-mail, papel, 2FA, bloqueio e último acesso", () => {
    renderIndex();

    const table = within(desktopTable());
    expect(table.getByText("Ana Dona")).toBeInTheDocument();
    expect(table.getByText("dono@example.com")).toBeInTheDocument();
    expect(table.getByText("owner")).toBeInTheDocument();
    expect(table.getByText("Ativo")).toBeInTheDocument();
    expect(table.getByText("há 2 h")).toBeInTheDocument();
    expect(table.getByText("Bruno Suporte")).toBeInTheDocument();
    expect(table.getByText("Pendente")).toBeInTheDocument();
    expect(table.getByText("Bloqueada")).toBeInTheDocument();
    expect(table.getByText("Nunca")).toBeInTheDocument();
  });

  it("o botão Novo admin mostra a tecla do atalho da conta, e some com os atalhos desligados", () => {
    const withShortcuts = (enabled: boolean) => ({
      props: {
        current_admin_permissions: ["manage_admins", "reset_two_factor"],
        current_admin_two_factor_enabled: true,
        current_admin_id: 999,
        keyboard_shortcuts: { enabled, bindings: {}, pinned_keys: [] },
      },
      component: "test",
    });
    usePageMock.mockReturnValue(withShortcuts(true));
    const { unmount } = renderIndex();
    expect(
      screen
        .getByRole("link", { name: "Novo admin" })
        .querySelector("[data-shortcut-badge]"),
    ).toHaveTextContent("N A");
    unmount();

    usePageMock.mockReturnValue(withShortcuts(false));
    renderIndex();
    expect(
      screen
        .getByRole("link", { name: "Novo admin" })
        .querySelector("[data-shortcut-badge]"),
    ).toBeNull();
  });

  it("mostra o total de todos os admins na descrição e na faixa de métricas", () => {
    renderIndex();

    expect(screen.getByText("5 admins no total")).toBeInTheDocument();
    expect(screen.getByText("com 2FA")).toBeInTheDocument();
    expect(screen.getByText("bloqueados")).toBeInTheDocument();
  });

  it("mostra quantos aparecem do total, no rodapé da lista", () => {
    renderIndex();

    expect(screen.getByText("2 de 5")).toBeInTheDocument();
  });

  it("as abas mostram a contagem sobre todos os admins", () => {
    renderIndex();

    const tabs = screen.getByRole("tablist", { name: "Situação dos admins" });
    expect(within(tabs).getByRole("tab", { name: /Todos/ })).toHaveTextContent(
      "5",
    );
    expect(within(tabs).getByRole("tab", { name: /Ativos/ })).toHaveTextContent(
      "4",
    );
    expect(
      within(tabs).getByRole("tab", { name: /Bloqueados/ }),
    ).toHaveTextContent("1");
    expect(
      within(tabs).getByRole("tab", { name: /Sem 2FA/ }),
    ).toHaveTextContent("2");
  });

  it("escolher uma aba recarrega no servidor com admins_status e volta à página 1", async () => {
    const user = userEvent.setup();
    renderIndex();

    await user.click(screen.getByRole("tab", { name: /Bloqueados/ }));

    expect(routerReloadMock).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          admins_page: 1,
          admins_status: "blocked",
          admins_open: "",
        }) as Record<string, unknown>,
      }),
    );
  });

  it("filtrar por papel e por 2FA manda listas separadas por vírgula ao servidor", async () => {
    const user = userEvent.setup();
    renderIndex();

    await user.click(
      screen.getByRole("button", { name: /^Papel/, expanded: false }),
    );
    await user.click(await screen.findByRole("checkbox", { name: "suporte" }));

    expect(routerReloadMock).toHaveBeenLastCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ admins_roles: "2" }) as Record<
          string,
          unknown
        >,
      }),
    );
  });

  it("sem resultado e com filtro ativo, o vazio oferece Limpar filtros, que zera tudo", async () => {
    const user = userEvent.setup();
    renderIndex({
      admins: { ...baseProps.admins, records: [], total_count: 0 },
    });
    await user.click(screen.getByRole("tab", { name: /Bloqueados/ }));
    routerReloadMock.mockClear();

    await user.click(
      await screen.findByRole("button", { name: "Limpar filtros" }),
    );

    expect(routerReloadMock).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          admins_search: "",
          admins_roles: "",
          admins_two_factor: "",
          admins_status: "",
        }) as Record<string, unknown>,
      }),
    );
  });

  it("sem filtro nem busca, o vazio não mostra Limpar filtros", () => {
    renderIndex({
      admins: { ...baseProps.admins, records: [], total_count: 0 },
    });

    expect(screen.queryByRole("button", { name: "Limpar filtros" })).toBeNull();
  });

  it("linka pra edição de um admin pelo menu de ações da linha", async () => {
    const user = userEvent.setup();
    renderIndex();

    const actionButtons = within(desktopTable()).getAllByRole("button", {
      name: "Ações",
    });
    await user.click(actionButtons[0]);

    expect(
      await screen.findByRole("menuitem", { name: "Editar" }),
    ).toHaveAttribute("href", edit_admin_admin_path(1));
  });

  it("linka pra criar um admin novo", () => {
    renderIndex();

    expect(screen.getByRole("link", { name: "Novo admin" })).toHaveAttribute(
      "href",
      new_admin_admin_path(),
    );
  });

  it("busca dispara um reload com as props da lista e o termo digitado", async () => {
    const user = userEvent.setup();
    renderIndex();

    await user.type(
      screen.getByPlaceholderText("Buscar por nome, e-mail ou papel..."),
      "ana",
    );

    await waitFor(() => {
      expect(routerReloadMock).toHaveBeenCalledWith(
        expect.objectContaining({
          only: ["admins", "counts", "open_admin_id", "activity"],
          data: expect.objectContaining({ admins_search: "ana" }) as Record<
            string,
            unknown
          >,
        }),
      );
    });
    expect(routerReloadMock).toHaveBeenCalledTimes(1);
  });

  describe("detalhe do admin", () => {
    it("abrir o detalhe de uma linha pede ao servidor admins_open com o id", async () => {
      const user = userEvent.setup();
      renderIndex();

      await user.click(within(desktopTable()).getByText("Ana Dona"));

      expect(routerReloadMock).toHaveBeenCalledWith(
        expect.objectContaining({
          only: ["open_admin_id", "activity"],
          data: { admins_open: 1 },
        }),
      );
      const drawer = await screen.findByRole("dialog");
      expect(within(drawer).getByText("Conta")).toBeInTheDocument();
      expect(within(drawer).getByText("Ativa")).toBeInTheDocument();
    });

    it("abre já no admin indicado pela URL e mostra a atividade recente quando ela vem do servidor", async () => {
      renderIndex({
        open_admin_id: 1,
        activity: [
          {
            id: 10,
            event_type: "login_succeeded",
            happened_at: new Date().toISOString(),
          },
          {
            id: 11,
            event_type: "logout",
            happened_at: new Date().toISOString(),
          },
        ],
      });

      const drawer = await screen.findByRole("dialog");
      expect(within(drawer).getByText("Atividade")).toBeInTheDocument();
      expect(within(drawer).getAllByRole("listitem")).toHaveLength(2);
    });

    it("sem atividade do servidor (sem view_audit_log), o bloco de atividade não aparece", async () => {
      renderIndex({ open_admin_id: 1, activity: null });

      const drawer = await screen.findByRole("dialog");
      expect(within(drawer).queryByText("Atividade")).toBeNull();
    });

    it("avisa quando a pessoa não tem atividade registrada", async () => {
      renderIndex({ open_admin_id: 1, activity: [] });

      expect(
        await screen.findByText("Nenhuma atividade registrada."),
      ).toBeInTheDocument();
    });

    it("fechar o detalhe limpa admins_open", async () => {
      const user = userEvent.setup();
      renderIndex({ open_admin_id: 1, activity: [] });
      await screen.findByRole("dialog");

      await user.keyboard("{Escape}");

      expect(routerReloadMock).toHaveBeenCalledWith(
        expect.objectContaining({ data: { admins_open: "" } }),
      );
    });
  });
});
