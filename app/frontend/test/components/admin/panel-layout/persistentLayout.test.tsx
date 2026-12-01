import { render, screen } from "@testing-library/react";
import { type ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import withPanelLayout from "@/components/admin/panel-layout/withPanelLayout";

vi.mock("@inertiajs/react", () => ({
  Head: () => null,
  Link: "a",
  router: { delete: vi.fn() },
  usePage: () => ({
    props: {
      current_admin_permissions: ["manage_admins", "manage_roles"],
      current_admin_two_factor_enabled: true,
      current_admin: {
        email_address: "ana@loja.com",
        first_name: "Ana",
        last_name: "Souza",
        role_name: "Gerente",
      },
      store: { name: null, logo_url: null },
    },
    component: "Admin/Admins/Index",
    url: "/admin/admins",
  }),
}));

function pageWith(
  layout: ReturnType<typeof withPanelLayout>,
  content: ReactNode,
) {
  const [Layout, props] = layout;

  return <Layout {...props}>{content}</Layout>;
}

const adminsLayout = withPanelLayout("admin.admins.index.title");
const rolesLayout = withPanelLayout("admin.roles.index.title");

describe("layout persistente do painel", () => {
  it("embrulha a página no PanelLayout", () => {
    render(pageWith(adminsLayout, <p>conteúdo da página</p>));

    expect(screen.getByRole("main")).toHaveTextContent("conteúdo da página");
    expect(
      expect(
        screen.getByRole("navigation", { name: "Navegação principal" }),
      ).toBeInTheDocument(),
    );
  });

  it("trocar de página mantém o mesmo menu lateral e o mesmo conteúdo-raiz no DOM", () => {
    const { container, rerender } = render(
      pageWith(adminsLayout, <p>página A</p>),
    );
    const aside = container.querySelector("aside");
    const main = container.querySelector("main");

    rerender(pageWith(rolesLayout, <p>página B</p>));

    expect(screen.getByText("página B")).toBeInTheDocument();
    expect(screen.queryByText("página A")).toBeNull();
    expect(container.querySelector("aside")).toBe(aside);
    expect(container.querySelector("main")).toBe(main);
  });
});
