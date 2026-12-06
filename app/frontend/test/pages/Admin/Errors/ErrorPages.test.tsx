import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ErrorsForbidden from "@/pages/Admin/Errors/Forbidden";
import ErrorsInternalServerError from "@/pages/Admin/Errors/InternalServerError";
import ErrorsNotFound from "@/pages/Admin/Errors/NotFound";
import ErrorsSessionExpired from "@/pages/Admin/Errors/SessionExpired";
import {
  admin_admins_path,
  admin_audit_events_path,
  new_admin_session_path,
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

describe("Admin/Errors/InternalServerError", () => {
  const reload = vi.fn();
  const originalLocation = window.location;

  beforeEach(() => {
    reload.mockClear();
    Object.defineProperty(window, "location", {
      value: { reload },
      configurable: true,
    });
  });

  afterEach(() => {
    Object.defineProperty(window, "location", {
      value: originalLocation,
      configurable: true,
    });
  });

  it("mostra a página 500 em tela cheia, sem menu nem barra do painel", () => {
    render(<ErrorsInternalServerError request_id="req-9f3a" />);

    expect(
      screen.getByRole("heading", { name: "Algo deu errado do nosso lado" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.queryByRole("navigation")).toBeNull();
  });

  it("mostra o request_id como código do erro e permite copiá-lo", async () => {
    const user = userEvent.setup({ writeToClipboard: false });
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue(undefined);
    render(<ErrorsInternalServerError request_id="req-9f3a" />);

    expect(screen.getByText("Código do erro")).toBeInTheDocument();
    expect(screen.getByText("req-9f3a").tagName).toBe("CODE");
    await user.click(
      screen.getByRole("button", { name: "Copiar código do erro" }),
    );

    expect(writeText).toHaveBeenCalledWith("req-9f3a");
  });

  it("'Tentar de novo' recarrega a página e 'Ir para o painel' leva ao dashboard", async () => {
    const user = userEvent.setup();
    render(<ErrorsInternalServerError request_id="req-9f3a" />);

    await user.click(screen.getByRole("button", { name: "Tentar de novo" }));

    expect(reload).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("link", { name: "Ir para o painel" }),
    ).toHaveAttribute("href", root_path());
  });
});

describe("Admin/Errors/SessionExpired", () => {
  it("explica a expiração por segurança, em tela cheia", () => {
    render(<ErrorsSessionExpired />);

    expect(
      screen.getByRole("heading", { name: "Sua sessão expirou" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Por segurança/)).toBeInTheDocument();
    expect(screen.queryByRole("navigation")).toBeNull();
  });

  it("'Entrar de novo' leva ao login", () => {
    render(<ErrorsSessionExpired />);

    expect(
      screen.getByRole("link", { name: "Entrar de novo" }),
    ).toHaveAttribute("href", new_admin_session_path());
  });
});
