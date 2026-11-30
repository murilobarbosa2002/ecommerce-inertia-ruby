import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import FormSection from "@/components/admin/form-section/FormSection";

describe("FormSection", () => {
  it("é uma região nomeada pelo título", () => {
    render(
      <FormSection title="Identidade" description="Como o papel aparece.">
        <input aria-label="Nome" />
      </FormSection>,
    );

    expect(
      screen.getByRole("region", { name: "Identidade" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Identidade" }),
    ).toBeInTheDocument();
  });

  it("mostra a explicação à esquerda e os campos à direita", () => {
    render(
      <FormSection title="Identidade" description="Como o papel aparece.">
        <input aria-label="Nome" />
      </FormSection>,
    );

    expect(screen.getByText("Como o papel aparece.")).toBeInTheDocument();
    expect(screen.getByLabelText("Nome")).toBeInTheDocument();
  });

  it("sem descrição, não renderiza o parágrafo", () => {
    const { container } = render(
      <FormSection title="Identidade">
        <input aria-label="Nome" />
      </FormSection>,
    );

    expect(container.querySelector("header p")).toBeNull();
  });

  it("usa uma grade de 240px + 1fr a partir de md, em cartão de vidro", () => {
    render(
      <FormSection title="Identidade">
        <input aria-label="Nome" />
      </FormSection>,
    );

    expect(screen.getByRole("region")).toHaveClass(
      "md:grid-cols-[240px_1fr]",
      "glass-surface",
    );
  });
});
