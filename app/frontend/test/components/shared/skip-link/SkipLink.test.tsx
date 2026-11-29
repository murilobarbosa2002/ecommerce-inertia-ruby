import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import SkipLink from "@/components/shared/skip-link/SkipLink";

function renderWithTarget() {
  render(
    <>
      <SkipLink targetId="conteudo" />
      <button type="button">menu</button>
      <main id="conteudo" tabIndex={-1} />
    </>,
  );
}

describe("SkipLink", () => {
  it("é um link rotulado apontando pro alvo", () => {
    renderWithTarget();

    const link = screen.getByRole("link", { name: "Pular para o conteúdo" });
    expect(link).toHaveAttribute("href", "#conteudo");
  });

  it("clicar leva o foco ao alvo", async () => {
    const user = userEvent.setup();
    renderWithTarget();

    await user.click(
      screen.getByRole("link", { name: "Pular para o conteúdo" }),
    );

    expect(screen.getByRole("main")).toHaveFocus();
  });

  it("Enter no link, vindo do teclado, leva o foco ao alvo pulando o resto", async () => {
    const user = userEvent.setup();
    renderWithTarget();

    await user.tab();
    await user.keyboard("{Enter}");

    expect(screen.getByRole("main")).toHaveFocus();
  });
});
