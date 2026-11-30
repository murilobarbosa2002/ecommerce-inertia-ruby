import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import Switch from "@/components/shared/switch/Switch";

describe("Switch", () => {
  it("é um interruptor acessível, começando desligado", () => {
    render(<Switch aria-label="Notificações" />);

    expect(
      screen.getByRole("switch", { name: "Notificações" }),
    ).toHaveAttribute("aria-checked", "false");
  });

  it("liga e desliga ao clicar e avisa a mudança", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <Switch aria-label="Notificações" onCheckedChange={onCheckedChange} />,
    );

    await user.click(screen.getByRole("switch"));
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
    expect(onCheckedChange).toHaveBeenCalledWith(true);

    await user.click(screen.getByRole("switch"));
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
  });

  it("alterna com a barra de espaço quando focado", async () => {
    const user = userEvent.setup();
    render(<Switch aria-label="Notificações" />);

    await user.tab();
    await user.keyboard(" ");

    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });

  it("desabilitado, não muda e fica a 55%", async () => {
    const user = userEvent.setup();
    render(<Switch aria-label="Notificações" disabled />);

    await user.click(screen.getByRole("switch"));

    expect(screen.getByRole("switch")).toBeDisabled();
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
    expect(screen.getByRole("switch")).toHaveClass("disabled:opacity-55");
  });

  it("ligado, usa o acento no trilho", () => {
    render(<Switch aria-label="Notificações" defaultChecked />);

    expect(screen.getByRole("switch")).toHaveClass(
      "data-[state=checked]:bg-accent",
    );
    expect(screen.getByRole("switch")).toHaveAttribute("data-state", "checked");
  });
});
