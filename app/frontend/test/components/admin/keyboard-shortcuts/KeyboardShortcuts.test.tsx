import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import KeyboardShortcuts from "@/components/admin/keyboard-shortcuts/KeyboardShortcuts";
import { admin_roles_path, new_admin_admin_path, root_path } from "@/routes";

const { visitMock, pageProps } = vi.hoisted(() => ({
  visitMock: vi.fn(),
  pageProps: {
    current_admin_permissions: [] as string[],
    keyboard_shortcuts: null as {
      enabled: boolean;
      bindings: Record<string, string>;
      pinned_keys: string[];
    } | null,
  },
}));

vi.mock("@inertiajs/react", () => ({
  router: { visit: visitMock },
  usePage: () => ({ props: pageProps }),
}));

function configure(
  permissions: string[],
  shortcuts: {
    enabled?: boolean;
    bindings?: Record<string, string>;
    pinned_keys?: string[];
  } | null,
) {
  pageProps.current_admin_permissions = permissions;
  pageProps.keyboard_shortcuts = shortcuts
    ? { enabled: true, bindings: {}, pinned_keys: [], ...shortcuts }
    : null;
}

beforeEach(() => {
  visitMock.mockClear();
});

afterEach(() => {
  document.body.innerHTML = "";
});

describe("KeyboardShortcuts", () => {
  it("N A abre o formulário de novo admin para quem pode criar admins", async () => {
    const user = userEvent.setup();
    configure(["manage_admins"], {});
    render(<KeyboardShortcuts />);

    await user.keyboard("na");

    expect(visitMock).toHaveBeenCalledWith(new_admin_admin_path());
  });

  it("mostra a dica com o nome das páginas enquanto espera a segunda tecla", async () => {
    const user = userEvent.setup();
    configure(["manage_admins", "manage_roles"], {});
    render(<KeyboardShortcuts />);

    await user.keyboard("n");

    expect(screen.getByRole("status")).toHaveTextContent("Novo admin");
    expect(screen.getByRole("status")).toHaveTextContent("Novo papel");
  });

  it("usa a tecla personalizada da conta no lugar da padrão", async () => {
    const user = userEvent.setup();
    configure(["manage_admins"], { bindings: { new_admin: "n x" } });
    render(<KeyboardShortcuts />);

    await user.keyboard("na");
    expect(visitMock).not.toHaveBeenCalled();

    await user.keyboard("nx");
    expect(visitMock).toHaveBeenCalledWith(new_admin_admin_path());
  });

  it("navega para uma página de navegação fixada, com a tecla escolhida", async () => {
    const user = userEvent.setup();
    configure(["manage_roles"], {
      pinned_keys: ["roles", "dashboard"],
      bindings: { roles: "g r" },
    });
    render(<KeyboardShortcuts />);

    await user.keyboard("gr");
    expect(visitMock).toHaveBeenLastCalledWith(admin_roles_path());

    await user.keyboard("gd");
    expect(visitMock).toHaveBeenLastCalledWith(root_path());
  });

  it("não faz nada com os atalhos desativados na conta", async () => {
    const user = userEvent.setup();
    configure(["manage_admins"], { enabled: false });
    render(<KeyboardShortcuts />);

    await user.keyboard("na");

    expect(visitMock).not.toHaveBeenCalled();
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("não navega para página que a permissão da conta não abre", async () => {
    const user = userEvent.setup();
    configure([], {});
    render(<KeyboardShortcuts />);

    await user.keyboard("na");

    expect(visitMock).not.toHaveBeenCalled();
  });

  it("não navega para página que não está fixada no card", async () => {
    const user = userEvent.setup();
    configure(["manage_admins"], { pinned_keys: ["new_admin"] });
    render(<KeyboardShortcuts />);

    await user.keyboard("ga");

    expect(visitMock).not.toHaveBeenCalled();
  });

  it("sem as preferências (tela pré-autenticação), não faz nada", async () => {
    const user = userEvent.setup();
    configure(["manage_admins"], null);
    render(<KeyboardShortcuts />);

    await user.keyboard("na");

    expect(visitMock).not.toHaveBeenCalled();
  });
});
