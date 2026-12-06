import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import FormField from "@/components/shared/form-field/FormField";

// register() de verdade devolve { name, onChange, onBlur, ref } — só o
// suficiente pro FormField espalhar no Input é simulado aqui, sem precisar
// de um useForm real (docs/adr/0026).
const fakeRegister = {
  name: "email_address",
  onChange: vi.fn(),
  onBlur: vi.fn(),
  ref: vi.fn(),
};

describe("FormField", () => {
  it("renderiza label associada ao input via htmlFor/id", () => {
    render(
      <FormField id="email_address" label="E-mail" register={fakeRegister} />,
    );

    expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
  });

  it("não mostra erro quando error não é informado", () => {
    render(
      <FormField id="email_address" label="E-mail" register={fakeRegister} />,
    );

    expect(screen.queryByRole("paragraph")).not.toBeInTheDocument();
    expect(screen.getByLabelText("E-mail")).not.toHaveClass(
      "border-danger-solid",
    );
  });

  it("mostra a mensagem de erro e marca o input como inválido quando error é informado", () => {
    render(
      <FormField
        id="email_address"
        label="E-mail"
        error="Informe o e-mail"
        register={fakeRegister}
      />,
    );

    expect(screen.getByText("Informe o e-mail")).toBeInTheDocument();
    expect(screen.getByLabelText("E-mail")).toHaveClass("border-danger-solid");
  });

  it("repassa props nativas do input (type, autoComplete, inputMode)", () => {
    render(
      <FormField
        id="otp_code"
        label="Código"
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        register={{ ...fakeRegister, name: "otp_code" }}
      />,
    );

    const input = screen.getByLabelText("Código");
    expect(input).toHaveAttribute("inputMode", "numeric");
    expect(input).toHaveAttribute("autoComplete", "one-time-code");
  });

  it("espalha o register no input (name chega até o elemento real)", () => {
    render(
      <FormField id="email_address" label="E-mail" register={fakeRegister} />,
    );

    expect(screen.getByLabelText("E-mail")).toHaveAttribute(
      "name",
      "email_address",
    );
  });

  describe("campo de senha", () => {
    it("não mostra o botão de mostrar/ocultar quando type não é password", () => {
      render(
        <FormField id="email_address" label="E-mail" register={fakeRegister} />,
      );

      expect(
        screen.queryByRole("button", { name: "Mostrar senha" }),
      ).not.toBeInTheDocument();
    });

    it("começa oculto e alterna pra texto visível ao clicar no botão", async () => {
      const user = userEvent.setup();
      render(
        <FormField
          id="password"
          label="Senha"
          type="password"
          register={{ ...fakeRegister, name: "password" }}
        />,
      );

      const input = screen.getByLabelText("Senha");
      expect(input).toHaveAttribute("type", "password");

      await user.click(screen.getByRole("button", { name: "Mostrar senha" }));

      expect(input).toHaveAttribute("type", "text");
      expect(
        screen.getByRole("button", { name: "Ocultar senha" }),
      ).toBeInTheDocument();

      await user.click(screen.getByRole("button", { name: "Ocultar senha" }));

      expect(input).toHaveAttribute("type", "password");
    });
  });

  it("liga o campo ao erro por aria-describedby e aria-invalid", () => {
    render(
      <FormField
        id="email_address"
        label="E-mail"
        error="Informe o e-mail"
        register={fakeRegister}
      />,
    );

    const input = screen.getByLabelText("E-mail");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Informe o e-mail");
  });

  it("sem erro, não declara aria-invalid nem aria-describedby", () => {
    render(
      <FormField id="email_address" label="E-mail" register={fakeRegister} />,
    );

    const input = screen.getByLabelText("E-mail");
    expect(input).not.toHaveAttribute("aria-invalid");
    expect(input).not.toHaveAttribute("aria-describedby");
  });

  it("mostra a dica abaixo do campo e a liga a ele por aria-describedby", () => {
    render(
      <FormField
        id="otp_code"
        label="Código"
        hint="6 dígitos do app."
        register={fakeRegister}
      />,
    );

    expect(screen.getByText("6 dígitos do app.")).toHaveAttribute(
      "id",
      "otp_code-hint",
    );
    expect(screen.getByLabelText("Código")).toHaveAttribute(
      "aria-describedby",
      "otp_code-hint",
    );
  });

  it("com erro e dica, o campo é descrito pelos dois", () => {
    render(
      <FormField
        id="otp_code"
        label="Código"
        hint="6 dígitos do app."
        error="Informe o código"
        register={fakeRegister}
      />,
    );

    expect(screen.getByLabelText("Código")).toHaveAttribute(
      "aria-describedby",
      "otp_code-error otp_code-hint",
    );
  });

  it("sem dica nem erro, não há aria-describedby", () => {
    render(<FormField id="otp_code" label="Código" register={fakeRegister} />);

    expect(screen.getByLabelText("Código")).not.toHaveAttribute(
      "aria-describedby",
    );
  });

  it("aplica as classes extras do campo, junto com o recuo do botão de olho na senha", () => {
    render(
      <>
        <FormField
          id="otp_code"
          label="Código"
          inputClassName="h-12 text-center"
          register={fakeRegister}
        />
        <FormField
          id="password"
          label="Senha"
          type="password"
          inputClassName="font-mono"
          register={fakeRegister}
        />
      </>,
    );

    expect(screen.getByLabelText("Código")).toHaveClass("h-12", "text-center");
    expect(screen.getByLabelText("Senha")).toHaveClass("pr-10", "font-mono");
  });
});
