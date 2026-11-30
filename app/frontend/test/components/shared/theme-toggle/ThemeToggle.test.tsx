import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ThemeToggle from "@/components/shared/theme-toggle/ThemeToggle";

describe("ThemeToggle", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("dark");
    localStorage.clear();
  });

  afterEach(() => {
    document.documentElement.classList.remove("dark");
    localStorage.clear();
  });

  it("começa oferecendo ativar o tema escuro quando o tema atual é claro", () => {
    render(<ThemeToggle />);

    expect(
      screen.getByRole("button", { name: "Ativar tema escuro" }),
    ).toBeInTheDocument();
  });

  it("alterna o tema e o rótulo ao ser clicado", async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);

    await user.click(
      screen.getByRole("button", { name: "Ativar tema escuro" }),
    );

    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(
      screen.getByRole("button", { name: "Ativar tema claro" }),
    ).toBeInTheDocument();
  });

  it("marca o botão para a troca de tema achar a origem do efeito", () => {
    render(<ThemeToggle />);

    expect(screen.getByRole("button")).toHaveAttribute("data-theme-toggle");
  });

  it("passa o centro do botão como origem da revelação circular", async () => {
    const start = vi.fn((callback: () => void) => {
      callback();
      return { ready: Promise.resolve(), finished: Promise.resolve() };
    });
    Object.assign(document, { startViewTransition: start });
    const animate = vi.fn();
    Element.prototype.animate = animate as never;
    const user = userEvent.setup();
    render(<ThemeToggle />);
    const button = screen.getByRole("button");
    button.getBoundingClientRect = () =>
      ({ left: 100, top: 20, width: 40, height: 40 }) as DOMRect;

    await user.click(button);
    await Promise.resolve();
    await Promise.resolve();

    expect(animate).toHaveBeenCalledWith(
      expect.objectContaining({
        clipPath: expect.arrayContaining([
          "circle(0px at 120px 40px)",
        ]) as unknown,
      }),
      expect.anything(),
    );

    Reflect.deleteProperty(document, "startViewTransition");
  });
});
