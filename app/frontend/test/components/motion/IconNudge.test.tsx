import { fireEvent, render, screen } from "@testing-library/react";
import { MotionConfig } from "motion/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import IconNudge from "@/components/motion/IconNudge";

const animateMock = vi.fn(() => ({ cancel: vi.fn() }));

function iconOf() {
  const icon = screen.getByText("ícone").closest("[data-icon-nudge]");
  if (!icon) throw new Error("sem IconNudge");
  return icon;
}

describe("IconNudge", () => {
  beforeEach(() => {
    animateMock.mockClear();
    Object.defineProperty(HTMLElement.prototype, "animate", {
      configurable: true,
      value: animateMock,
    });
  });

  it("passar o mouse no link anima o ícone (não só o ícone em si)", () => {
    render(
      <a href="/x">
        <IconNudge>ícone</IconNudge>
        texto
      </a>,
    );

    fireEvent.pointerEnter(screen.getByRole("link"), { pointerType: "mouse" });

    expect(animateMock).toHaveBeenCalledTimes(1);
    expect(animateMock.mock.calls[0]).toBeDefined();
    expect(iconOf()).toBeInTheDocument();
  });

  it("toque não dispara o efeito de passar o mouse", () => {
    render(
      <a href="/x">
        <IconNudge>ícone</IconNudge>
      </a>,
    );

    fireEvent.pointerEnter(screen.getByRole("link"), { pointerType: "touch" });

    expect(animateMock).not.toHaveBeenCalled();
  });

  it("sair, pressionar e soltar também animam", () => {
    render(
      <a href="/x">
        <IconNudge>ícone</IconNudge>
      </a>,
    );
    const link = screen.getByRole("link");

    fireEvent.pointerDown(link);
    fireEvent.pointerUp(link);
    fireEvent.pointerLeave(link);

    expect(animateMock).toHaveBeenCalledTimes(3);
  });

  it("dá um pulo quando passa a ser o item selecionado, e não ao montar", () => {
    const { rerender } = render(
      <a href="/x">
        <IconNudge selected={false}>ícone</IconNudge>
      </a>,
    );
    expect(animateMock).not.toHaveBeenCalled();

    rerender(
      <a href="/x">
        <IconNudge selected>ícone</IconNudge>
      </a>,
    );

    expect(animateMock).toHaveBeenCalledTimes(1);
  });

  it("com movimento reduzido não anima nada", () => {
    render(
      <MotionConfig reducedMotion="always">
        <a href="/x">
          <IconNudge>ícone</IconNudge>
        </a>
      </MotionConfig>,
    );

    fireEvent.pointerEnter(screen.getByRole("link"), { pointerType: "mouse" });
    fireEvent.pointerDown(screen.getByRole("link"));

    expect(animateMock).not.toHaveBeenCalled();
  });
});
