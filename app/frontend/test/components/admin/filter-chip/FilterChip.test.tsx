import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import FilterChip from "@/components/admin/filter-chip/FilterChip";

describe("FilterChip", () => {
  it("é um botão com o rótulo, de 32px de altura", () => {
    render(<FilterChip label="Papel" />);

    expect(screen.getByRole("button", { name: "Papel" })).toHaveClass("h-8");
  });

  it("inativo (sem contagem), é tracejado, sem ponto nem pílula", () => {
    const { container } = render(<FilterChip label="Papel" />);

    expect(screen.getByRole("button")).toHaveClass("border-dashed");
    expect(screen.getByRole("button")).toHaveAttribute("data-active", "false");
    expect(container.querySelector("[data-filter-dot]")).toBeNull();
    expect(container.querySelector("[data-filter-count]")).toBeNull();
  });

  it("ativo (contagem 1 ou mais), tem borda sólida de acento, ponto e a contagem em pílula", () => {
    const { container } = render(<FilterChip label="Papel" count={3} />);

    expect(screen.getByRole("button")).toHaveClass(
      "border-accent",
      "bg-accent-soft",
    );
    expect(screen.getByRole("button")).not.toHaveClass("border-dashed");
    expect(container.querySelector("[data-filter-dot]")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(container.querySelector("[data-filter-count]")).toHaveTextContent(
      "3",
    );
  });

  it("zero continua inativo", () => {
    const { container } = render(<FilterChip label="Papel" count={0} />);

    expect(screen.getByRole("button")).toHaveAttribute("data-active", "false");
    expect(container.querySelector("[data-filter-count]")).toBeNull();
  });

  it("repassa props nativas e a ref (o Radix Trigger precisa delas)", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    render(
      <FilterChip ref={ref} label="Papel" onClick={onClick} aria-expanded />,
    );

    await user.click(screen.getByRole("button"));

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(ref.current).toBe(screen.getByRole("button"));
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });
});
