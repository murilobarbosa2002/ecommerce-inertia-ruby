import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Spinner from "@/components/shared/spinner/Spinner";

describe("Spinner", () => {
  it("sem rótulo é decorativo", () => {
    const { container } = render(<Spinner />);

    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("com rótulo vira role=status e o leitor de tela lê o texto", () => {
    render(<Spinner label="Salvando…" />);

    expect(screen.getByRole("status")).toHaveTextContent("Salvando…");
  });

  it.each([
    ["sm", "size-3.5"],
    ["md", "size-5"],
    ["lg", "size-8"],
  ] as const)("tamanho %s usa %s", (size, expected) => {
    const { container } = render(<Spinner size={size} />);

    expect(container.firstChild).toHaveClass("spinner-ring", expected);
  });

  it("o tamanho padrão é md", () => {
    const { container } = render(<Spinner />);

    expect(container.firstChild).toHaveClass("size-5");
  });
});
