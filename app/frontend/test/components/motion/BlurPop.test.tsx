import { type ReactNode } from "react";

import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

// Mesmo motivo do mock em Reveal.test.tsx: testa só a lógica do BlurPop,
// não o motor de animação do Motion em si.
vi.mock("motion/react", () => ({
  motion: {
    div: ({
      children,
      initial,
      animate,
      exit,
      transition,
      ...rest
    }: {
      children?: ReactNode;
      initial?: unknown;
      animate?: unknown;
      exit?: unknown;
      transition?: unknown;
    } & Record<string, unknown>) => (
      <div
        data-initial={JSON.stringify(initial)}
        data-animate={JSON.stringify(animate)}
        data-exit={JSON.stringify(exit)}
        data-transition={JSON.stringify(transition)}
        {...rest}
      >
        {children}
      </div>
    ),
  },
  useReducedMotion: vi.fn(),
}));

import { useReducedMotion } from "motion/react";

import BlurPop from "@/components/motion/BlurPop";

const mockUseReducedMotion = vi.mocked(useReducedMotion);

function readAttr(
  container: HTMLElement,
  name: string,
): Record<string, unknown> {
  return JSON.parse(
    container.firstElementChild?.getAttribute(name) ?? "{}",
  ) as Record<string, unknown>;
}

describe("BlurPop", () => {
  beforeEach(() => {
    mockUseReducedMotion.mockReturnValue(false);
  });

  it("renderiza os filhos e repassa props arbitrárias (Radix asChild)", () => {
    render(
      <BlurPop side="top" role="tooltip" data-state="open">
        <p>dica</p>
      </BlurPop>,
    );

    expect(screen.getByRole("tooltip")).toHaveAttribute("data-state", "open");
    expect(screen.getByText("dica")).toBeInTheDocument();
  });

  it.each([
    ["top", { y: 8 }],
    ["bottom", { y: -8 }],
    ["left", { x: 8 }],
    ["right", { x: -8 }],
  ] as const)(
    "com side=%s entra deslocado para longe do gatilho, com escala e desfoque",
    (side, offset) => {
      const { container } = render(
        <BlurPop side={side}>
          <p>dica</p>
        </BlurPop>,
      );

      const initial = readAttr(container, "data-initial");
      expect(initial).toMatchObject({ opacity: 0, scale: 0.9, ...offset });
      expect(initial.filter).toBe("blur(6px)");
      expect(readAttr(container, "data-animate")).toMatchObject({
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
        filter: "blur(0px)",
      });
    },
  );

  it("sai mais rápido do que entra", () => {
    const { container } = render(
      <BlurPop side="top">
        <p>dica</p>
      </BlurPop>,
    );

    const enter = readAttr(container, "data-animate") as {
      transition: { duration: number };
    };
    const exit = readAttr(container, "data-exit") as {
      transition: { duration: number };
    };
    expect(exit.transition.duration).toBeLessThan(enter.transition.duration);
  });

  it("com movimento reduzido vira só um fade, sem escala, deslocamento nem desfoque", () => {
    mockUseReducedMotion.mockReturnValue(true);
    const { container } = render(
      <BlurPop side="top">
        <p>dica</p>
      </BlurPop>,
    );

    const initial = readAttr(container, "data-initial");
    expect(initial).toEqual({ opacity: 0 });
    expect(readAttr(container, "data-exit")).toEqual({
      opacity: 0,
      transition: { duration: 0 },
    });
  });

  it("aceita escala, distância, desfoque e durações próprios (o menu usa valores maiores que o tooltip)", () => {
    const { container } = render(
      <BlurPop
        side="bottom"
        scale={0.94}
        distance={6}
        blur={8}
        enterDuration={0.32}
        exitDuration={0.18}
      >
        <p>menu</p>
      </BlurPop>,
    );

    const initial = readAttr(container, "data-initial");
    expect(initial).toMatchObject({ scale: 0.94, y: -6, filter: "blur(8px)" });
    expect(
      (
        readAttr(container, "data-animate") as {
          transition: { duration: number };
        }
      ).transition.duration,
    ).toBe(0.32);
    expect(
      (readAttr(container, "data-exit") as { transition: { duration: number } })
        .transition.duration,
    ).toBe(0.18);
  });
});
