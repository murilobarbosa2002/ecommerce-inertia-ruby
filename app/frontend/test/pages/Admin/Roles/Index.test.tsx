import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import RolesIndex from "@/pages/Admin/Roles/Index";
import {
  type OpenRole,
  type RolesIndexProps,
} from "@/pages/Admin/Roles/Index.types";
import { admin_role_path, admin_roles_path } from "@/routes";

const {
  routerReloadMock,
  routerPatchMock,
  routerPostMock,
  routerDeleteMock,
  routerOnMock,
  pageProps,
} = vi.hoisted(() => ({
  routerReloadMock: vi.fn(),
  routerPatchMock: vi.fn(),
  routerPostMock: vi.fn(),
  routerDeleteMock: vi.fn(),
  routerOnMock: vi.fn(() => () => undefined),
  pageProps: {
    current_admin_permissions: ["manage_roles"],
    current_admin_two_factor_enabled: true,
    keyboard_shortcuts: null as {
      enabled: boolean;
      bindings: Record<string, string>;
      pinned_keys: string[];
    } | null,
  },
}));

vi.mock("@inertiajs/react", () => ({
  Head: () => null,
  Link: "a",
  router: {
    reload: routerReloadMock,
    patch: routerPatchMock,
    post: routerPostMock,
    delete: routerDeleteMock,
    on: routerOnMock,
  },
  usePage: () => ({ props: pageProps, component: "test" }),
}));

const permissions = [
  { id: 1, key: "manage_admins", description: "Criar e editar admins" },
  { id: 2, key: "manage_roles", description: "Gerenciar papéis" },
  { id: 3, key: "view_audit_log", description: "Ver a auditoria" },
];

const baseProps: RolesIndexProps = {
  roles: {
    kind: "roles",
    records: [
      {
        id: 1,
        name: "owner",
        permission_ids: [1, 2, 3],
        permission_keys: ["manage_admins", "manage_roles", "view_audit_log"],
        admins_count: 1,
        immutable: true,
        has_draft: false,
      },
      {
        id: 2,
        name: "suporte",
        permission_ids: [1],
        permission_keys: ["manage_admins"],
        admins_count: 3,
        immutable: false,
        has_draft: false,
      },
    ],
    page: 1,
    total_pages: 1,
    total_count: 2,
  },
  counts: { roles: 2, permissions: 3, drafts: 0 },
  permissions,
  creating: false,
  open_role: null,
  draft: null,
};

const suporte: OpenRole = {
  id: 2,
  name: "suporte",
  permission_ids: [1],
  permission_keys: ["manage_admins"],
  admins_count: 3,
  immutable: false,
  admins: [
    { id: 10, name: "Bia Souza", email_address: "bia@example.com" },
    { id: 11, name: "Caio Lima", email_address: "caio@example.com" },
  ],
};

const owner: OpenRole = {
  id: 1,
  name: "owner",
  permission_ids: [1],
  permission_keys: ["manage_admins"],
  admins_count: 1,
  immutable: true,
  admins: [],
};

function setDesktop(matches: boolean) {
  window.matchMedia = ((query: string) => ({
    matches,
    media: query,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}

function renderIndex(overrides: Partial<RolesIndexProps> = {}) {
  return render(<RolesIndex {...baseProps} {...overrides} />);
}

describe("Admin/Roles/Index", () => {
  const originalMatchMedia = window.matchMedia.bind(window);

  beforeEach(() => {
    routerReloadMock.mockReset();
    routerPatchMock.mockReset();
    routerPostMock.mockReset();
    routerDeleteMock.mockReset();
    routerOnMock.mockClear();
    setDesktop(true);
  });

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  it("o botão Novo papel mostra a tecla do atalho da conta", () => {
    pageProps.keyboard_shortcuts = {
      enabled: true,
      bindings: { new_role: "n r" },
      pinned_keys: [],
    };
    renderIndex();
    pageProps.keyboard_shortcuts = null;

    expect(
      screen
        .getByRole("button", { name: "Novo papel" })
        .querySelector("[data-shortcut-badge]"),
    ).toHaveTextContent("N R");
  });

  it("sem atalhos nas preferências, o botão Novo papel fica sem selo", () => {
    renderIndex();

    expect(
      screen
        .getByRole("button", { name: "Novo papel" })
        .querySelector("[data-shortcut-badge]"),
    ).toBeNull();
  });

  it("Novo papel pede ao servidor o editor vazio via roles_open=new", async () => {
    const user = userEvent.setup();
    renderIndex();

    await user.click(screen.getByRole("button", { name: "Novo papel" }));

    expect(routerReloadMock).toHaveBeenCalledWith(
      expect.objectContaining({
        only: ["open_role", "creating", "draft"],
        data: { roles_open: "new" },
      }),
    );
  });

  it("mostra uma frase de descrição e os totais reais na faixa de métricas", () => {
    renderIndex();

    expect(
      screen.getByText(
        "O que cada papel pode fazer no painel e quantas pessoas o têm.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("papéis")).toBeInTheDocument();
    expect(screen.getByText("permissões")).toBeInTheDocument();
  });

  it("lista cada papel com a contagem de permissões e de admins", () => {
    renderIndex();

    const list = within(screen.getByRole("list", { name: "Papéis" }));
    const suporteItem = list.getByText("suporte").closest("li");
    expect(suporteItem).not.toBeNull();
    const item = within(suporteItem as HTMLElement);
    expect(item.getByText("1 permissão")).toBeInTheDocument();
    expect(item.getByText("3")).toBeInTheDocument();
    expect(list.getByText("3 permissões")).toBeInTheDocument();
  });

  it("escolher um papel pede o detalhe dele ao servidor via roles_open", async () => {
    const user = userEvent.setup();
    renderIndex();

    await user.click(screen.getByRole("button", { name: /suporte/ }));

    expect(routerReloadMock).toHaveBeenCalledWith(
      expect.objectContaining({
        only: ["open_role", "creating", "draft"],
        data: { roles_open: 2 },
      }),
    );
  });

  it("sem papel aberto, o painel pede para escolher um", () => {
    renderIndex();

    expect(
      screen.getByText("Escolha um papel para ver o que ele pode fazer."),
    ).toBeInTheDocument();
  });

  describe("detalhe do papel (painel ao lado, no desktop)", () => {
    it("papel comum abre no editor, com o nome e as permissões em switches", () => {
      renderIndex({ open_role: suporte });

      const panel = within(screen.getByRole("complementary"));
      expect(panel.getByLabelText("Nome")).toHaveValue("suporte");
      expect(
        panel.getByRole("switch", { name: "manage_admins" }),
      ).toBeChecked();
      expect(
        panel.getByRole("switch", { name: "manage_roles" }),
      ).not.toBeChecked();
      expect(panel.queryByRole("link", { name: "Editar" })).toBeNull();
    });

    it("lista os admins do papel quando o servidor os enviou", () => {
      renderIndex({ open_role: suporte });

      const panel = within(screen.getByRole("complementary"));
      expect(panel.getByText("Bia Souza")).toBeInTheDocument();
      expect(panel.getByText("caio@example.com")).toBeInTheDocument();
    });

    it("sem a lista de admins (sem permissão), mostra só a contagem", () => {
      renderIndex({ open_role: { ...suporte, admins: null } });

      const panel = within(screen.getByRole("complementary"));
      expect(panel.queryByText("Bia Souza")).toBeNull();
      expect(panel.getByText("3 admins têm este papel.")).toBeInTheDocument();
    });

    it("o owner aparece com todas as permissões, imutável e sem Editar", () => {
      renderIndex({ open_role: owner });

      const panel = within(screen.getByRole("complementary"));
      expect(panel.getByText("Imutável")).toBeInTheDocument();
      expect(
        panel.getByText(/sempre tem toda permissão existente/),
      ).toBeInTheDocument();
      expect(panel.queryByRole("link", { name: "Editar" })).toBeNull();
      panel.getAllByRole("listitem").forEach((item) => {
        if (item.hasAttribute("data-granted")) {
          expect(item).toHaveAttribute("data-granted", "true");
        }
      });
    });
  });

  describe("editor do papel", () => {
    const noAdmins: OpenRole = { ...suporte, admins_count: 0, admins: [] };

    it("sem alterações, a barra avisa que nada está pendente", () => {
      renderIndex({ open_role: suporte });

      expect(
        screen.getByText("Nenhuma alteração pendente"),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Salvar alterações" }),
      ).toBeDisabled();
    });

    it("alterar o nome marca como não salvo e Descartar volta ao salvo", async () => {
      const user = userEvent.setup();
      renderIndex({ open_role: suporte });

      await user.type(screen.getByLabelText("Nome"), "-novo");
      expect(screen.getByText("Alterações não salvas")).toBeInTheDocument();

      await user.click(screen.getByRole("button", { name: "Descartar" }));

      expect(screen.getByLabelText("Nome")).toHaveValue("suporte");
      expect(
        screen.getByText("Nenhuma alteração pendente"),
      ).toBeInTheDocument();
    });

    it("salva nome, permissões e motivo no servidor", async () => {
      const user = userEvent.setup();
      renderIndex({ open_role: suporte });

      await user.type(screen.getByLabelText("Nome"), "-novo");
      await user.click(screen.getByRole("switch", { name: "manage_roles" }));
      await user.type(screen.getByLabelText("Motivo da alteração"), "Ajuste");
      await user.click(
        screen.getByRole("button", { name: "Salvar alterações" }),
      );

      await waitFor(() => {
        expect(routerPatchMock).toHaveBeenCalledWith(
          admin_role_path(2),
          {
            name: "suporte-novo",
            permission_ids: [1, 2],
            change_reason: "Ajuste",
          },
          expect.anything(),
        );
      });
    });

    it("não salva sem o motivo e mostra o erro", async () => {
      const user = userEvent.setup();
      renderIndex({ open_role: suporte });

      await user.type(screen.getByLabelText("Nome"), "-novo");
      await user.click(
        screen.getByRole("button", { name: "Salvar alterações" }),
      );

      expect(await screen.findByText("Informe o motivo")).toBeInTheDocument();
      expect(routerPatchMock).not.toHaveBeenCalled();
    });

    it("o editor de papel novo cria via POST e não oferece excluir", async () => {
      const user = userEvent.setup();
      renderIndex({ creating: true });

      expect(
        screen.queryByRole("button", { name: "Excluir papel" }),
      ).toBeNull();
      await user.type(screen.getByLabelText("Nome"), "gerente");
      await user.click(screen.getByRole("switch", { name: "manage_admins" }));
      await user.type(screen.getByLabelText("Motivo da criação"), "Time novo");
      await user.click(screen.getByRole("button", { name: "Criar papel" }));

      await waitFor(() => {
        expect(routerPostMock).toHaveBeenCalledWith(
          admin_roles_path(),
          { name: "gerente", permission_ids: [1], change_reason: "Time novo" },
          expect.anything(),
        );
      });
    });

    it("excluir fica desabilitado enquanto há admins com o papel, e explica por quê", () => {
      renderIndex({ open_role: suporte });

      expect(
        screen.getByRole("button", { name: "Excluir papel" }),
      ).toBeDisabled();
      expect(
        screen.getByText(/3 admins ainda têm este papel/),
      ).toBeInTheDocument();
    });

    it("excluir pede o motivo num diálogo e envia DELETE com ele", async () => {
      const user = userEvent.setup();
      renderIndex({ open_role: noAdmins });

      await user.click(screen.getByRole("button", { name: "Excluir papel" }));
      const dialog = await screen.findByRole("dialog");
      await user.click(
        within(dialog).getByRole("button", { name: "Excluir papel" }),
      );
      expect(
        await within(dialog).findByText("Informe o motivo da exclusão"),
      ).toBeInTheDocument();
      expect(routerDeleteMock).not.toHaveBeenCalled();

      await user.type(
        within(dialog).getByLabelText("Motivo da exclusão"),
        "Sem uso",
      );
      await user.click(
        within(dialog).getByRole("button", { name: "Excluir papel" }),
      );

      await waitFor(() => {
        expect(routerDeleteMock).toHaveBeenCalledWith(admin_role_path(2), {
          data: { change_reason: "Sem uso" },
        });
      });
    });

    it("o owner não tem campos, switches nem botão de excluir", () => {
      renderIndex({ open_role: owner });

      const panel = within(screen.getByRole("complementary"));
      expect(panel.queryByLabelText("Nome")).toBeNull();
      expect(panel.queryByRole("switch")).toBeNull();
      expect(panel.queryByRole("button", { name: "Excluir papel" })).toBeNull();
    });

    describe("proteção contra sair com alterações não salvas", () => {
      type BeforeListener = () => boolean;

      function lastBeforeListener(): BeforeListener {
        const calls = routerOnMock.mock.calls as unknown as [
          string,
          BeforeListener,
        ][];
        const call = calls.filter(([event]) => event === "before").pop();
        if (!call) throw new Error("nenhum listener before registrado");
        return call[1];
      }

      it("sem alterações, não registra nenhuma proteção", () => {
        renderIndex({ open_role: suporte });

        expect(routerOnMock).not.toHaveBeenCalled();
      });

      it("com alterações, a navegação pergunta antes e respeita a resposta", async () => {
        const user = userEvent.setup();
        const confirm = vi.spyOn(window, "confirm");
        renderIndex({ open_role: suporte });
        await user.type(screen.getByLabelText("Nome"), "x");

        confirm.mockReturnValueOnce(false);
        expect(lastBeforeListener()()).toBe(false);
        confirm.mockReturnValueOnce(true);
        expect(lastBeforeListener()()).toBe(true);
        expect(confirm).toHaveBeenCalledTimes(2);
        confirm.mockRestore();
      });

      it("o próprio envio do formulário não dispara a pergunta", async () => {
        const user = userEvent.setup();
        const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
        let allowed: boolean | null = null;
        routerPatchMock.mockImplementation(() => {
          allowed = lastBeforeListener()();
        });
        renderIndex({ open_role: suporte });

        await user.type(screen.getByLabelText("Nome"), "x");
        await user.type(screen.getByLabelText("Motivo da alteração"), "Ajuste");
        await user.click(
          screen.getByRole("button", { name: "Salvar alterações" }),
        );

        await waitFor(() => {
          expect(allowed).toBe(true);
        });
        expect(confirm).not.toHaveBeenCalled();
        confirm.mockRestore();
      });
    });
  });

  describe("no celular", () => {
    beforeEach(() => {
      setDesktop(false);
    });

    it("não tem painel ao lado; o detalhe abre num Drawer", async () => {
      renderIndex({ open_role: suporte });

      expect(screen.queryByRole("complementary")).toBeNull();
      const drawer = await screen.findByRole("dialog");
      expect(within(drawer).getByText("manage_admins")).toBeInTheDocument();
    });

    it("fechar o Drawer limpa roles_open", async () => {
      const user = userEvent.setup();
      renderIndex({ open_role: suporte });
      await screen.findByRole("dialog");

      await user.keyboard("{Escape}");

      expect(routerReloadMock).toHaveBeenCalledWith(
        expect.objectContaining({ data: { roles_open: "" } }),
      );
    });
  });

  it("sem papéis, mostra o estado vazio", () => {
    renderIndex({
      roles: {
        kind: "roles",
        records: [],
        page: 1,
        total_pages: 1,
        total_count: 0,
      },
    });

    expect(screen.getByText("Nenhum papel encontrado")).toBeInTheDocument();
  });
});
