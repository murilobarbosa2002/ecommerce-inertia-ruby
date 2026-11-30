import { type ReactNode } from "react";

import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("motion/react", () => ({
  motion: {
    div: ({
      children,
      variants,
      ...rest
    }: { children?: ReactNode; variants?: unknown } & Record<
      string,
      unknown
    >) => (
      <div data-variants={JSON.stringify(variants)} {...rest}>
        {children}
      </div>
    ),
    li: ({
      children,
      variants,
      ...rest
    }: { children?: ReactNode; variants?: unknown } & Record<
      string,
      unknown
    >) => (
      <li data-variants={JSON.stringify(variants)} {...rest}>
        {children}
      </li>
    ),
  },
  useReducedMotion: vi.fn(),
}));

import { useReducedMotion } from "motion/react";

import StaggerItem from "@/components/motion/StaggerItem";

const mockUseReducedMotion = vi.mocked(useReducedMotion);

describe("StaggerItem", () => {
  beforeEach(() => {
    mockUseReducedMotion.mockReturnValue(false);
  });

  it("renderiza os filhos", () => {
    render(
      <StaggerItem>
        <p>conteúdo</p>
      </StaggerItem>,
    );

    expect(screen.getByText("conteúdo")).toBeInTheDocument();
  });

  it("renderiza a tag pedida via as (li), não div", () => {
    const { container } = render(<StaggerItem as="li">item</StaggerItem>);

    expect(container.querySelector("li")).toBeInTheDocument();
    expect(container.querySelector("div")).not.toBeInTheDocument();
  });

  it("aplica o deslocamento vertical quando o SO não pede movimento reduzido", () => {
    const { container } = render(
      <StaggerItem>
        <p>conteúdo</p>
      </StaggerItem>,
    );

    const variants = JSON.parse(
      container.firstElementChild?.getAttribute("data-variants") ?? "{}",
    ) as { hidden: { y: number }; show: { transition: { duration: number } } };

    expect(variants.hidden.y).toBe(12);
    expect(variants.show.transition.duration).toBe(0.3);
  });

  it("zera o deslocamento e a duração quando o SO pede movimento reduzido", () => {
    mockUseReducedMotion.mockReturnValue(true);

    const { container } = render(
      <StaggerItem>
        <p>conteúdo</p>
      </StaggerItem>,
    );

    const variants = JSON.parse(
      container.firstElementChild?.getAttribute("data-variants") ?? "{}",
    ) as { hidden: { y: number }; show: { transition: { duration: number } } };

    expect(variants.hidden.y).toBe(0);
    expect(variants.show.transition.duration).toBe(0);
  });

  it("com effect=blur entra subindo 14px, de escala 0.985 e desfoque de 8px, em 0.65s", () => {
    const { container } = render(
      <StaggerItem effect="blur">
        <p>conteúdo</p>
      </StaggerItem>,
    );

    const variants = JSON.parse(
      container.firstElementChild?.getAttribute("data-variants") ?? "{}",
    ) as {
      hidden: { opacity: number; y: number; scale: number; filter: string };
      show: {
        y: number;
        scale: number;
        filter: string;
        transition: { duration: number; ease: number[] };
      };
    };

    expect(variants.hidden).toEqual({
      opacity: 0,
      y: 14,
      scale: 0.985,
      filter: "blur(8px)",
    });
    expect(variants.show.scale).toBe(1);
    expect(variants.show.filter).toBe("blur(0px)");
    expect(variants.show.transition.duration).toBe(0.65);
    expect(variants.show.transition.ease).toEqual([0.2, 0.8, 0.2, 1]);
  });

  it("com effect=blur e movimento reduzido, só o fundido: sem deslocamento, escala, desfoque nem duração", () => {
    mockUseReducedMotion.mockReturnValue(true);

    const { container } = render(
      <StaggerItem effect="blur">
        <p>conteúdo</p>
      </StaggerItem>,
    );

    const variants = JSON.parse(
      container.firstElementChild?.getAttribute("data-variants") ?? "{}",
    ) as {
      hidden: Record<string, unknown>;
      show: { transition: { duration: number } };
    };

    expect(variants.hidden).toEqual({ opacity: 0, y: 0 });
    expect(variants.show.transition.duration).toBe(0);
  });

  it("repassa tabIndex, handlers e atributos aria/data ao elemento", () => {
    const onClick = vi.fn();
    const { container } = render(
      <StaggerItem
        as="li"
        tabIndex={0}
        onClick={onClick}
        attributes={{ "aria-haspopup": "dialog", "data-selected": true }}
      >
        item
      </StaggerItem>,
    );
    const item = container.querySelector("li");

    item?.click();

    expect(item).toHaveAttribute("tabindex", "0");
    expect(item).toHaveAttribute("aria-haspopup", "dialog");
    expect(item).toHaveAttribute("data-selected", "true");
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
