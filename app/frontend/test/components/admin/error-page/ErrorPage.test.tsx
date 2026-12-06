import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Search } from "lucide-react";
import { describe, expect, it, vi } from "vitest";

import ErrorPage from "@/components/admin/error-page/ErrorPage";

vi.mock("@inertiajs/react", () => ({ Link: "a" }));

const base = {
  code: "404",
  icon: Search,
  title: "Página não encontrada",
  text: "O endereço não existe.",
  primary: { label: "Ir para o painel", href: "/" },
};

describe("ErrorPage", () => {
  it("mostra o título como h1, o texto e o numeral decorativo", () => {
    const { container } = render(<ErrorPage {...base} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Página não encontrada" }),
    ).toBeInTheDocument();
    expect(screen.getByText("O endereço não existe.")).toBeInTheDocument();
    const numeral = container.querySelector(".error-numeral");
    expect(numeral).toHaveTextContent("404");
    expect(numeral).toHaveAttribute("aria-hidden", "true");
  });

  it("o título recebe o foco ao montar, para o leitor de tela anunciar o erro", () => {
    render(<ErrorPage {...base} />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveFocus();
  });

  it("a ação principal com href é um link e a secundária com onClick é um botão", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<ErrorPage {...base} secondary={{ label: "Voltar", onClick }} />);

    expect(
      screen.getByRole("link", { name: "Ir para o painel" }),
    ).toHaveAttribute("href", "/");
    await user.click(screen.getByRole("button", { name: "Voltar" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("sem ação secundária, só a principal aparece", () => {
    render(<ErrorPage {...base} />);

    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });

  it("mostra a linha de apoio com o código (a permissão exigida)", () => {
    render(
      <ErrorPage
        {...base}
        meta={{ label: "Permissão necessária", value: "manage_roles" }}
      />,
    );

    expect(screen.getByText("Permissão necessária")).toBeInTheDocument();
    expect(screen.getByText("manage_roles").tagName).toBe("CODE");
  });

  it("lista as sugestões como links, com o rótulo", () => {
    render(
      <ErrorPage
        {...base}
        suggestionsLabel="Talvez você procure:"
        suggestions={[
          { label: "Painel", href: "/" },
          { label: "Admins", href: "/admin/admins" },
        ]}
      />,
    );

    expect(screen.getByText("Talvez você procure:")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Admins" })).toHaveAttribute(
      "href",
      "/admin/admins",
    );
  });

  it("sem sugestões nem linha de apoio, não desenha nenhum dos dois", () => {
    const { container } = render(<ErrorPage {...base} />);

    expect(container.querySelector("code")).toBeNull();
    expect(screen.queryByText("Talvez você procure:")).toBeNull();
  });
});
