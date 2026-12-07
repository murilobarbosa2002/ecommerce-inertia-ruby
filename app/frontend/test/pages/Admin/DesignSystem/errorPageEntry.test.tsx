import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import ErrorPageEntry from "@/pages/Admin/DesignSystem/entries/components/ErrorPageEntry";
import { designSystemEntries } from "@/pages/Admin/DesignSystem/registry";

vi.mock("@inertiajs/react", () => ({ Link: "a" }));

describe("entrada das páginas de erro na galeria", () => {
  it("está registrada no grupo de componentes", () => {
    const entry = designSystemEntries.find(({ id }) => id === "error-page");

    expect(entry?.group).toBe("components");
    expect(entry?.component).toBe(ErrorPageEntry);
  });

  it("mostra o 404 com as sugestões, o 403 com a permissão e o 500 com o código copiável", () => {
    const { container } = render(<ErrorPageEntry />);

    expect(
      screen.getByRole("heading", { name: "Página não encontrada" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Você não tem acesso a esta tela" }),
    ).toBeInTheDocument();
    expect(screen.getByText("manage_roles")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Algo deu errado do nosso lado" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Copiar código do erro" }),
    ).toBeInTheDocument();
    expect(
      [...container.querySelectorAll(".error-numeral")].map(
        (n) => n.textContent,
      ),
    ).toEqual(["404", "403", "500"]);
  });
});
