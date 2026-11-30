import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Input from "@/components/shared/input/Input";

describe("Input", () => {
  it("repassa props nativas", () => {
    render(<Input aria-label="E-mail" type="email" />);

    expect(screen.getByLabelText("E-mail")).toHaveAttribute("type", "email");
  });

  it("aplica a className passada junto da variante", () => {
    render(<Input aria-label="E-mail" className="max-w-sm" />);

    expect(screen.getByLabelText("E-mail")).toHaveClass("max-w-sm");
  });

  it("encaminha o ref pro elemento input real (necessário pro register() do React Hook Form)", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Input aria-label="E-mail" ref={ref} />);

    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  it("muda de estilo quando invalid é true, sem quebrar quando omitido", () => {
    render(<Input aria-label="E-mail" invalid />);

    // border-danger-solid: par já validado contra `surface` em
    // test/styles/tokens.test.ts (3:1, WCAG 1.4.11) — não danger-text, que
    // é pro texto da mensagem de erro, não pra borda do campo.
    expect(screen.getByLabelText("E-mail")).toHaveClass("border-danger-solid");
  });

  it("tem 34px de altura e foco com borda de acento e halo accent-soft", () => {
    render(<Input aria-label="Nome" />);

    expect(screen.getByLabelText("Nome")).toHaveClass(
      "h-8.5",
      "border-field",
      "focus-visible:border-accent",
      "focus-visible:ring-3",
      "focus-visible:ring-accent-soft",
    );
  });

  it("inválido, a borda e o halo do foco passam a ser de perigo", () => {
    render(<Input aria-label="Nome" invalid />);

    expect(screen.getByLabelText("Nome")).toHaveClass(
      "border-danger-solid",
      "focus-visible:ring-danger-soft",
    );
  });
});
