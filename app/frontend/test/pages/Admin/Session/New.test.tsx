import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import SessionNew from "@/pages/Admin/Session/New";
import { admin_session_path } from "@/routes";

const { routerPostMock } = vi.hoisted(() => ({ routerPostMock: vi.fn() }));

vi.mock("@inertiajs/react", () => ({
  Head: () => null,
  Link: "a",
  router: { post: routerPostMock },
  usePage: () => ({ flash: {} }),
}));

describe("Admin/Session/New", () => {
  beforeEach(() => {
    routerPostMock.mockClear();
  });

  it("envia e-mail e senha pra /admin/login, com lembrar de mim desmarcado por padrão", async () => {
    const user = userEvent.setup();
    render(<SessionNew />);

    await user.type(screen.getByLabelText("E-mail"), "admin@example.com");
    await user.type(screen.getByLabelText("Senha"), "senha-correta");
    await user.click(screen.getByRole("button", { name: "Entrar" }));

    await waitFor(() => {
      expect(routerPostMock).toHaveBeenCalledWith(admin_session_path(), {
        email_address: "admin@example.com",
        password: "senha-correta",
        remember_me: false,
      });
    });
  });

  it("o aviso do lembrar de mim muda com a marcação: 24 horas sem marcar, 30 dias marcado", async () => {
    const user = userEvent.setup();
    render(<SessionNew />);
    const checkbox = screen.getByRole("checkbox", { name: "Lembrar de mim" });
    const notice = () => document.getElementById("remember_me-notice");

    expect(notice()).toHaveTextContent("Sem marcar, a sessão dura 24 horas.");
    expect(notice()).not.toHaveTextContent("30 dias");

    await user.click(checkbox);
    expect(notice()).toHaveTextContent("30 dias");
    expect(notice()).toHaveTextContent(
      "não recomendado em computadores compartilhados",
    );
    expect(notice()).not.toHaveTextContent("24 horas");

    await user.click(checkbox);
    expect(notice()).toHaveTextContent("Sem marcar, a sessão dura 24 horas.");
  });

  it("o aviso é anunciado e descreve a caixa de lembrar de mim", () => {
    render(<SessionNew />);

    const notice = document.getElementById("remember_me-notice");
    expect(notice).toHaveAttribute("aria-live", "polite");
    expect(
      screen.getByRole("checkbox", { name: "Lembrar de mim" }),
    ).toHaveAttribute("aria-describedby", "remember_me-notice");
  });

  it("mostra o título, a descrição, a etiqueta do painel e o link de esqueci minha senha", () => {
    render(<SessionNew />);

    expect(screen.getByRole("heading", { name: "Entrar" })).toBeInTheDocument();
    expect(
      screen.getByText("Acesse o painel administrativo da loja."),
    ).toBeInTheDocument();
    expect(screen.getByText("Painel administrativo")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Esqueci minha senha" }),
    ).toBeInTheDocument();
  });

  it("envia remember_me true quando a caixa é marcada", async () => {
    const user = userEvent.setup();
    render(<SessionNew />);

    await user.type(screen.getByLabelText("E-mail"), "admin@example.com");
    await user.type(screen.getByLabelText("Senha"), "senha-correta");
    await user.click(screen.getByRole("checkbox", { name: "Lembrar de mim" }));
    await user.click(screen.getByRole("button", { name: "Entrar" }));

    await waitFor(() => {
      expect(routerPostMock).toHaveBeenCalledWith(admin_session_path(), {
        email_address: "admin@example.com",
        password: "senha-correta",
        remember_me: true,
      });
    });
  });

  it("não envia e mostra erro quando os campos estão vazios", async () => {
    const user = userEvent.setup();
    render(<SessionNew />);

    await user.click(screen.getByRole("button", { name: "Entrar" }));

    expect(await screen.findByText("Informe o e-mail")).toBeInTheDocument();
    expect(screen.getByText("Informe a senha")).toBeInTheDocument();
    expect(routerPostMock).not.toHaveBeenCalled();
  });
});
