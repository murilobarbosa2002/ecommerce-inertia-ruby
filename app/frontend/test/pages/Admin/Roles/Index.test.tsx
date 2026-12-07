import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import RolesIndex from "@/pages/Admin/Roles/Index";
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

function desktopTable() {
  return screen.getByRole("table");
}

describe("Admin/Roles/Index", () => {
  const roles = {
    records: [
      {
        id: 1,
        name: "owner",
        permission_ids: [1, 2],
        permission_keys: ["manage_admins", "manage_roles"],
      },
      {
        id: 2,
        name: "suporte",
        permission_ids: [1],
        permission_keys: ["manage_admins"],
      },
    ],
    page: 1,
    total_pages: 1,
    total_count: 2,
  };

  it("o botão Novo papel mostra a tecla do atalho da conta", () => {
    pageProps.keyboard_shortcuts = {
      enabled: true,
      bindings: { new_role: "n r" },
      pinned_keys: [],
    };
    render(<RolesIndex roles={roles} />);
    pageProps.keyboard_shortcuts = null;

    expect(
      screen
        .getByRole("link", { name: "Novo papel" })
        .querySelector("[data-shortcut-badge]"),
    ).toHaveTextContent("N R");
  });

  it("sem atalhos nas preferências, o botão Novo papel fica sem selo", () => {
    render(<RolesIndex roles={roles} />);

    expect(
      screen
        .getByRole("link", { name: "Novo papel" })
        .querySelector("[data-shortcut-badge]"),
    ).toBeNull();
  });

  it("lista os papéis com nome e chips de permissão", () => {
    render(<RolesIndex roles={roles} />);

    const table = within(desktopTable());
    const ownerRowElement = table.getByText("owner").closest("tr");
    expect(ownerRowElement).not.toBeNull();
    const ownerRow = within(ownerRowElement as HTMLElement);
    expect(ownerRow.getByText("manage_admins")).toBeInTheDocument();
    expect(ownerRow.getByText("manage_roles")).toBeInTheDocument();
    expect(table.getByText("suporte")).toBeInTheDocument();
  });

  it("mostra quantos papéis existem no total na descrição", () => {
    render(<RolesIndex roles={roles} />);

    expect(screen.getByText("2 papéis no total")).toBeInTheDocument();
  });

  it("a tabela não tem menu de ações; Editar fica no detalhe aberto pela linha", async () => {
    const user = userEvent.setup();
    render(<RolesIndex roles={roles} />);

    expect(
      within(desktopTable()).queryByRole("button", { name: "Ações" }),
    ).toBeNull();

    await user.click(within(desktopTable()).getAllByRole("row")[1]);
    const drawer = await screen.findByRole("dialog");

    expect(
      within(drawer).getByRole("link", { name: "Editar" }),
    ).toHaveAttribute("href", edit_admin_role_path(1));
  });
  it("linka pra criar um papel novo", () => {
    render(<RolesIndex roles={roles} />);

    expect(screen.getByRole("link", { name: "Novo papel" })).toHaveAttribute(
      "href",
      new_admin_role_path(),
    );
  });
});
