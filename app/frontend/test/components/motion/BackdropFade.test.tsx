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

import BackdropFade from "@/components/motion/BackdropFade";

const read = (el: HTMLElement, key: string) =>
  JSON.parse(el.getAttribute(key) ?? "null") as Record<string, unknown>;

describe("BackdropFade", () => {
  beforeEach(() => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
  });

  it("o desfoque do fundo cresce na entrada e volta a zero na saída", () => {
    render(<BackdropFade data-testid="b" blur={6} />);
    const el = screen.getByTestId("b");

    expect(read(el, "data-initial")).toMatchObject({
      opacity: 0,
      backdropFilter: "blur(0px)",
    });
    expect(read(el, "data-animate")).toMatchObject({
      opacity: 1,
      backdropFilter: "blur(6px)",
    });
    expect(read(el, "data-exit")).toMatchObject({
      opacity: 0,
      backdropFilter: "blur(0px)",
    });
  });

  it("com reduced motion só muda a opacidade e sem duração", () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(<BackdropFade data-testid="b" />);
    const el = screen.getByTestId("b");

    expect(read(el, "data-animate")).not.toHaveProperty("backdropFilter");
    expect(read(el, "data-animate")).toMatchObject({
      transition: { duration: 0 },
    });
  });
});
