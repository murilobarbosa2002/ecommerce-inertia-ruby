import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import FieldError from "@/components/shared/field-error/FieldError";

describe("FieldError", () => {
  it("renderiza a mensagem de erro", () => {
    render(<FieldError>Informe o e-mail</FieldError>);

    expect(screen.getByText("Informe o e-mail")).toBeInTheDocument();
  });

  it("tem ícone, escondido do leitor de tela, além do texto", () => {
    const { container } = render(<FieldError>Informe o e-mail</FieldError>);

    expect(container.querySelector("svg")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("aceita um id para o campo apontar em aria-describedby", () => {
    const { container } = render(
      <FieldError id="email-error">Informe o e-mail</FieldError>,
    );

    expect(container.querySelector("#email-error")).toHaveTextContent(
      "Informe o e-mail",
    );
  });
});
