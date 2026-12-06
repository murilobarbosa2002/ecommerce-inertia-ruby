import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import ErrorsForbidden from "@/pages/Admin/Errors/Forbidden";
import ErrorsNotFound from "@/pages/Admin/Errors/NotFound";
import {
  admin_admins_path,
  admin_audit_events_path,
  root_path,
} from "@/routes";

const { visitMock, pageProps } = vi.hoisted(() => ({
  visitMock: vi.fn(),
  pageProps: { current_admin_permissions: [] as string[] },
}));

vi.mock("@inertiajs/react", () => ({
  Head: () => null,
  Link: "a",
  router: { visit: visitMock },
  usePage: () => ({ props: pageProps }),
}));

beforeEach(() => {
  visitMock.mockClear();
  pageProps.current_admin_permissions = [];
});

describe("Admin/Errors/NotFound", () => {
  it("mostra a página 404 com título, texto e as duas ações", () => {
    render(<ErrorsNotFound />);

    expect(
      screen.getByRole("heading", { name: "Página não encontrada" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/O endereço não existe ou foi movido/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Ir para o painel" }),
    ).toHaveAttribute("href", root_path());
    expect(screen.getByRole("button", { name: "Voltar" })).toBeInTheDocument();
  });

  it("sugere só as telas que a permissão da conta abre", () => {
    pageProps.current_admin_permissions = ["manage_admins"];
    render(<ErrorsNotFound />);

    const suggestions = screen.getByText("Talvez você procure:").parentElement;
    expect(suggestions).toHaveTextContent("Painel");
    expect(suggestions).toHaveTextContent("Admins");
    expect(suggestions).not.toHaveTextContent("Papéis");
    expect(suggestions).not.toHaveTextContent("Auditoria");
    expect(screen.getByRole("link", { name: "Admins" })).toHaveAttribute(
      "href",
      admin_admins_path(),
    );
  });

  it("com a permissão de auditoria, sugere a auditoria", () => {
    pageProps.current_admin_permissions = ["view_audit_log"];
    render(<ErrorsNotFound />);

    expect(screen.getByRole("link", { name: "Auditoria" })).toHaveAttribute(
      "href",
      admin_audit_events_path(),
    );
  });

  it("Voltar usa o histórico, e sem histórico vai para o painel", async () => {
    const user = userEvent.setup();
    const back = vi
      .spyOn(window.history, "back")
      .mockImplementation(() => undefined);
    const length = vi.spyOn(window.history, "length", "get");
    render(<ErrorsNotFound />);

    length.mockReturnValue(3);
    await user.click(screen.getByRole("button", { name: "Voltar" }));
    expect(back).toHaveBeenCalledTimes(1);
    expect(visitMock).not.toHaveBeenCalled();

    length.mockReturnValue(1);
    await user.click(screen.getByRole("button", { name: "Voltar" }));
    expect(visitMock).toHaveBeenCalledWith(root_path());

    back.mockRestore();
    length.mockRestore();
  });
});

describe("Admin/Errors/Forbidden", () => {
  it("mostra a página 403 com a chave da permissão exigida", () => {
    render(<ErrorsForbidden permission="manage_roles" />);

    expect(
      screen.getByRole("heading", { name: "Você não tem acesso a esta tela" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Permissão necessária")).toBeInTheDocument();
    expect(screen.getByText("manage_roles").tagName).toBe("CODE");
    expect(
      screen.getByRole("link", { name: "Ir para o painel" }),
    ).toBeInTheDocument();
  });

  it("não sugere telas (nada que revele o que existe)", () => {
    pageProps.current_admin_permissions = ["manage_admins"];
    render(<ErrorsForbidden permission="manage_roles" />);

    expect(screen.queryByText("Talvez você procure:")).toBeNull();
  });
});
