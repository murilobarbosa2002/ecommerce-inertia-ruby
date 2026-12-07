import { type ReactNode } from "react";

import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

// Mesmo motivo do mock em Reveal.test.tsx: testa só a lógica do BlurPop,
// não o motor de animação do Motion em si.
vi.mock("motion/react", () => ({
  AnimatePresence: ({ children }: { children?: ReactNode }) => <>{children}</>,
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

import DirectionalSwap from "@/components/motion/DirectionalSwap";
import PageTransition from "@/components/motion/PageTransition";

const wrapperOf = (text: string): HTMLElement => {
  const parent = screen.getByText(text).parentElement;
  if (!parent) throw new Error("sem elemento pai");
  return parent;
};

const read = (el: HTMLElement, key: string) =>
  JSON.parse(el.getAttribute(key) ?? "null") as Record<string, unknown>;

describe("PageTransition", () => {
  beforeEach(() => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
  });

  it("a página entra subindo e desfocando, sem animar saída", () => {
    render(
      <PageTransition pageKey="a">
        <p>conteúdo</p>
      </PageTransition>,
    );
    const el = wrapperOf("conteúdo");

    expect(read(el, "data-initial")).toMatchObject({ opacity: 0, y: 14 });
    expect(read(el, "data-animate")).toMatchObject({ opacity: 1, y: 0 });
    expect(el.hasAttribute("data-exit")).toBe(false);
  });

  it("com reduced motion não anima", () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(
      <PageTransition pageKey="a">
        <p>conteúdo</p>
      </PageTransition>,
    );

    expect(
      screen.getByText("conteúdo").parentElement?.hasAttribute("data-initial"),
    ).toBe(false);
  });
});

describe("DirectionalSwap", () => {
  beforeEach(() => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
  });

  it("avançando, entra pela direita e sai para a esquerda", () => {
    render(
      <DirectionalSwap swapKey={2} direction={1}>
        <p>x</p>
      </DirectionalSwap>,
    );
    const el = wrapperOf("x");

    expect(Number(read(el, "data-initial").x)).toBeGreaterThan(0);
    expect(Number(read(el, "data-exit").x)).toBeLessThan(0);
  });

  it("voltando, inverte o sentido", () => {
    render(
      <DirectionalSwap swapKey={1} direction={-1}>
        <p>x</p>
      </DirectionalSwap>,
    );
    const el = wrapperOf("x");

    expect(Number(read(el, "data-initial").x)).toBeLessThan(0);
    expect(Number(read(el, "data-exit").x)).toBeGreaterThan(0);
  });
});
