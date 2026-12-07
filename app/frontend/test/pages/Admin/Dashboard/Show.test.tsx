import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import DashboardShow from "@/pages/Admin/Dashboard/Show";

const { routerPatchMock, pageProps } = vi.hoisted(() => ({
  routerPatchMock: vi.fn(),
  pageProps: {
    current_admin_permissions: ["manage_admins", "manage_roles"] as string[],
    current_admin_two_factor_enabled: true,
    keyboard_shortcuts: null as {
      enabled: boolean;
      bindings: Record<string, string>;
      pinned_keys: string[];
    } | null,
    current_admin: {
      email_address: "ana@example.com",
      first_name: "Ana",
      last_name: "Silva",
      role_name: "owner",
    },
  },
}));

vi.mock("@inertiajs/react", () => ({
  Head: () => null,
  Link: "a",
  router: { patch: routerPatchMock, delete: vi.fn(), reload: vi.fn() },
  usePage: () => ({
    props: pageProps,
    component: "Admin/Dashboard/Show",
  }),
}));

const baseProps = {
  stats: { total_admins: 3, admins_without_two_factor: 1, locked_admins: 2 },
  activity: null,
  failed_logins: null,
  quick_action_keys: [],
};

// Os atalhos e o cabeçalho têm um link "Novo admin" cada: a busca dos atalhos
// fica dentro do cartão deles pra não confundir os dois.
function shortcutsCard() {
  let node = screen.getByRole("heading", { name: "Atalhos" }).parentElement;
  while (node && !node.querySelector("ul")) node = node.parentElement;

  return within(node ?? document.body);
}

describe("Admin/Dashboard/Show", () => {
  afterEach(() => {
    vi.useRealTimers();
    pageProps.current_admin_permissions = ["manage_admins", "manage_roles"];
    pageProps.keyboard_shortcuts = null;
  });

  it("o botão Novo admin do cabeçalho mostra a tecla do atalho da conta", () => {
    pageProps.keyboard_shortcuts = {
      enabled: true,
      bindings: { new_admin: "n x" },
      pinned_keys: [],
    };
    render(<DashboardShow {...baseProps} />);

    const header = document.querySelector("header") ?? document.body;
    const link = within(header).getByRole("link", { name: "Novo admin" });
    expect(link.querySelector("[data-shortcut-badge]")).toHaveTextContent(
      "N X",
    );
  });

  it("sem atalho ativo (desligado ou página fora do card), o botão fica sem selo", () => {
    pageProps.keyboard_shortcuts = {
      enabled: false,
      bindings: {},
      pinned_keys: [],
    };
    const { unmount } = render(<DashboardShow {...baseProps} />);
    expect(document.querySelector("header [data-shortcut-badge]")).toBeNull();
    unmount();

    pageProps.keyboard_shortcuts = {
      enabled: true,
      bindings: {},
      pinned_keys: ["new_role"],
    };
    render(<DashboardShow {...baseProps} />);
    expect(document.querySelector("header [data-shortcut-badge]")).toBeNull();
  });

  it("saúda o admin pelo primeiro nome, conforme a hora do navegador", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 10, 30, 9, 0));
    const { unmount } = render(<DashboardShow {...baseProps} />);
    expect(
      screen.getByRole("heading", { name: "Bom dia, Ana" }),
    ).toBeInTheDocument();
    unmount();

    vi.setSystemTime(new Date(2026, 10, 30, 15, 0));
    const second = render(<DashboardShow {...baseProps} />);
    expect(
      screen.getByRole("heading", { name: "Boa tarde, Ana" }),
    ).toBeInTheDocument();
    second.unmount();

    vi.setSystemTime(new Date(2026, 10, 30, 22, 0));
    render(<DashboardShow {...baseProps} />);
    expect(
      screen.getByRole("heading", { name: "Boa noite, Ana" }),
    ).toBeInTheDocument();
  });

  it("mostra a data por extenso no eyebrow", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 10, 30, 9, 0));
    render(<DashboardShow {...baseProps} />);

    expect(
      screen.getByText("segunda-feira, 30 de novembro"),
    ).toBeInTheDocument();
  });

  it("sem permissão de auditoria (failed_logins nulo), mantém o subtítulo neutro", () => {
    render(<DashboardShow {...baseProps} failed_logins={null} />);

    expect(
      screen.getByText("Visão geral da operação e atalhos mais usados."),
    ).toBeInTheDocument();
  });

  it("sem falhas de login, diz que está tudo sob controle", () => {
    render(<DashboardShow {...baseProps} failed_logins={0} />);

    expect(
      screen.getByText("Visão operacional da loja. Tudo sob controle."),
    ).toBeInTheDocument();
  });

  it("com falhas de login, mostra a contagem no singular e no plural", () => {
    const { unmount } = render(
      <DashboardShow {...baseProps} failed_logins={1} />,
    );
    expect(
      screen.getByText(
        "Visão operacional da loja. 1 login com falha nos últimos 7 dias para revisar.",
      ),
    ).toBeInTheDocument();
    unmount();

    render(<DashboardShow {...baseProps} failed_logins={7} />);
    expect(
      screen.getByText(
        "Visão operacional da loja. 7 logins com falha nos últimos 7 dias para revisar.",
      ),
    ).toBeInTheDocument();
  });

  it("mostra o botão Novo admin no cabeçalho só com a permissão manage_admins", () => {
    const { unmount } = render(<DashboardShow {...baseProps} />);
    const header = document.querySelector("header") ?? document.body;
    expect(
      within(header).getByRole("link", { name: "Novo admin" }),
    ).toHaveAttribute("href", "/admin/admins/new");
    unmount();

    pageProps.current_admin_permissions = ["manage_roles"];
    render(<DashboardShow {...baseProps} />);
    expect(screen.queryByRole("link", { name: "Novo admin" })).toBeNull();
  });

  it("mostra os cartões de métrica com os valores recebidos", () => {
    render(<DashboardShow {...baseProps} />);

    expect(screen.getByText("3", { selector: ".sr-only" })).toBeInTheDocument();
    expect(screen.getByText("Total de admins")).toBeInTheDocument();
    expect(screen.getByText("1", { selector: ".sr-only" })).toBeInTheDocument();
    expect(screen.getByText("Sem 2FA ativo")).toBeInTheDocument();
    expect(screen.getByText("2", { selector: ".sr-only" })).toBeInTheDocument();
    expect(screen.getByText("Contas bloqueadas")).toBeInTheDocument();
  });

  it("não mostra o card de atividade quando activity é null (sem permissão view_audit_log)", () => {
    render(<DashboardShow {...baseProps} activity={null} />);

    expect(screen.queryByText("Atividade recente")).not.toBeInTheDocument();
  });

  it("mostra o card de atividade quando activity vem preenchido", () => {
    render(
      <DashboardShow
        {...baseProps}
        activity={{
          events: [
            {
              id: 1,
              event_type: "login_succeeded",
              happened_at: "2026-11-22T10:00:00Z",
              admin_email: "admin@example.com",
              performed_by_admin_email: "admin@example.com",
              metadata: {},
            },
          ],
          page: 1,
          per_page: 10,
          total_count: 1,
          total_pages: 1,
        }}
      />,
    );

    expect(screen.getByText("Atividade recente")).toBeInTheDocument();
    expect(screen.getByText("admin@example.com")).toBeInTheDocument();
    expect(screen.getByText(/fez login/)).toBeInTheDocument();
  });

  it("mostra os atalhos permitidos pelo admin logado quando nenhum foi escolhido ainda", () => {
    render(<DashboardShow {...baseProps} quick_action_keys={[]} />);

    expect(
      shortcutsCard().getByRole("link", { name: "Novo admin" }),
    ).toBeInTheDocument();
    expect(
      shortcutsCard().getByRole("link", { name: "Novo papel" }),
    ).toBeInTheDocument();
    expect(
      shortcutsCard().queryByRole("link", { name: "Configurações da loja" }),
    ).not.toBeInTheDocument();
  });

  it("mostra só os atalhos escolhidos, dentro dos permitidos", () => {
    render(<DashboardShow {...baseProps} quick_action_keys={["new_admin"]} />);

    expect(
      shortcutsCard().getByRole("link", { name: "Novo admin" }),
    ).toBeInTheDocument();
    expect(
      shortcutsCard().queryByRole("link", { name: "Novo papel" }),
    ).not.toBeInTheDocument();
  });

  it("salva os atalhos escolhidos no diálogo de configurar", async () => {
    const user = userEvent.setup();
    render(<DashboardShow {...baseProps} quick_action_keys={["new_admin"]} />);

    await user.click(
      screen.getByRole("button", { name: "Configurar atalhos" }),
    );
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
});
