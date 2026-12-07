import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import RolesIndex from "@/pages/Admin/Roles/Index";
import {
  type OpenRole,
  type RolesIndexProps,
} from "@/pages/Admin/Roles/Index.types";
import { edit_admin_role_path, new_admin_role_path } from "@/routes";

const { routerReloadMock, pageProps } = vi.hoisted(() => ({
  routerReloadMock: vi.fn(),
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
  router: { reload: routerReloadMock },
  usePage: () => ({ props: pageProps, component: "test" }),
}));

const permissions = [
  { id: 1, key: "manage_admins", description: "Criar e editar admins" },
  { id: 2, key: "manage_roles", description: "Gerenciar papéis" },
  { id: 3, key: "view_audit_log", description: "Ver a auditoria" },
];

const baseProps: RolesIndexProps = {
  roles: {
    records: [
      {
        id: 1,
        name: "owner",
        permission_ids: [1, 2, 3],
        permission_keys: ["manage_admins", "manage_roles", "view_audit_log"],
        admins_count: 1,
      },
      {
        id: 2,
        name: "suporte",
        permission_ids: [1],
        permission_keys: ["manage_admins"],
        admins_count: 3,
      },
    ],
    page: 1,
    total_pages: 1,
    total_count: 2,
  },
  counts: { roles: 2, permissions: 3 },
  permissions,
  open_role: null,
};

const suporte: OpenRole = {
  id: 2,
  name: "suporte",
  permission_ids: [1],
  permission_keys: ["manage_admins"],
  admins_count: 3,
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
        .getByRole("link", { name: "Novo papel" })
        .querySelector("[data-shortcut-badge]"),
    ).toHaveTextContent("N R");
  });

  it("sem atalhos nas preferências, o botão Novo papel fica sem selo", () => {
    renderIndex();

    expect(
      screen
        .getByRole("link", { name: "Novo papel" })
        .querySelector("[data-shortcut-badge]"),
    ).toBeNull();
  });

  it("linka pra criar um papel novo", () => {
    renderIndex();

    expect(screen.getByRole("link", { name: "Novo papel" })).toHaveAttribute(
      "href",
      new_admin_role_path(),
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
        only: ["open_role"],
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
    it("mostra as permissões agrupadas, marcando as concedidas e as não concedidas", () => {
      renderIndex({ open_role: suporte });

      const panel = within(
        screen.getByRole("complementary", { name: "Detalhe do papel" }),
      );
      expect(
        panel.getByRole("heading", { name: "Admins" }),
      ).toBeInTheDocument();
      const granted = panel.getByText("manage_admins").closest("li");
      const notGranted = panel.getByText("manage_roles").closest("li");
      expect(granted).toHaveAttribute("data-granted", "true");
      expect(notGranted).toHaveAttribute("data-granted", "false");
      expect(panel.getByText("Gerenciar papéis")).toBeInTheDocument();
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

    it("papel comum tem o link Editar", () => {
      renderIndex({ open_role: suporte });

      expect(
        within(screen.getByRole("complementary")).getByRole("link", {
          name: "Editar",
        }),
      ).toHaveAttribute("href", edit_admin_role_path(2));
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
      roles: { records: [], page: 1, total_pages: 1, total_count: 0 },
    });

    expect(screen.getByText("Nenhum papel encontrado")).toBeInTheDocument();
  });
});
