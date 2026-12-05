import { act, render } from "@testing-library/react";
import { MotionConfig } from "motion/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import CustomCursor, {
  NATIVE_CURSOR_HIDDEN_ATTRIBUTE,
} from "@/components/motion/CustomCursor";

function mockMedia(matching: Record<string, boolean>) {
  // eslint-disable-next-line @typescript-eslint/no-empty-function -- stub
  const noop = (): void => {};
  window.matchMedia = (query: string): MediaQueryList => ({
    matches: matching[query] ?? false,
    media: query,
    onchange: null,
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- MediaQueryList exige, mesmo deprecated
    addListener: noop,
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- MediaQueryList exige, mesmo deprecated
    removeListener: noop,
    addEventListener: noop,
    removeEventListener: noop,
    dispatchEvent: () => false,
  });
}

function pointerMove(
  target: Element | Window,
  x: number,
  y: number,
  pointerType = "mouse",
) {
  const event = new MouseEvent("pointermove", {
    clientX: x,
    clientY: y,
    bubbles: true,
  });
  Object.defineProperty(event, "pointerType", { value: pointerType });
  act(() => {
    target.dispatchEvent(event);
  });
}

function host(): HTMLElement | null {
  return document.querySelector<HTMLElement>("[data-cursor-host]");
}

function ring(): HTMLElement {
  const element = document.querySelector<HTMLElement>("[data-cursor-ring]");
  if (!element) throw new Error("anel ausente");

  return element;
}

function dot(): HTMLElement {
  const element = document.querySelector<HTMLElement>("[data-cursor-dot]");
  if (!element) throw new Error("ponto ausente");

  return element;
}

const FINE = { "(pointer: fine)": true };

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = "";
  document.documentElement.removeAttribute(NATIVE_CURSOR_HIDDEN_ATTRIBUTE);
});

describe("CustomCursor", () => {
  it("não renderiza nada sem ponteiro fino", () => {
    mockMedia({});
    render(<CustomCursor />);

    expect(host()).toBeNull();
  });

  it("não renderiza em forced-colors, mesmo com ponteiro fino", () => {
    mockMedia({ ...FINE, "(forced-colors: active)": true });
    render(<CustomCursor />);

    expect(host()).toBeNull();
  });

  it("é decorativo: aria-hidden e sem foco", () => {
    mockMedia(FINE);
    render(<CustomCursor />);

    expect(host()).toHaveAttribute("aria-hidden", "true");
    expect(host()?.querySelector("[tabindex]")).toBeNull();
  });

  it("mantém o cursor nativo até o primeiro movimento do mouse", () => {
    mockMedia(FINE);
    render(<CustomCursor />);

    expect(
      document.documentElement.hasAttribute(NATIVE_CURSOR_HIDDEN_ATTRIBUTE),
    ).toBe(false);
    expect(host()).not.toHaveAttribute("data-active");

    pointerMove(window, 10, 20);

    expect(
      document.documentElement.hasAttribute(NATIVE_CURSOR_HIDDEN_ATTRIBUTE),
    ).toBe(true);
    expect(host()).toHaveAttribute("data-active");
  });

  it("ignora toque", () => {
    mockMedia(FINE);
    render(<CustomCursor />);

    pointerMove(window, 10, 20, "touch");

    expect(host()).not.toHaveAttribute("data-active");
    expect(
      document.documentElement.hasAttribute(NATIVE_CURSOR_HIDDEN_ATTRIBUTE),
    ).toBe(false);
  });

  it("o ponto acompanha o ponteiro na hora e o anel nasce embaixo dele", () => {
    mockMedia(FINE);
    render(<CustomCursor />);

    pointerMove(window, 120, 80);

    expect(dot().style.transform).toBe("translate(120px, 80px)");
    expect(ring().style.transform).toBe("translate(120px, 80px)");
  });

  it("o anel segue com inércia e chega ao ponteiro depois de alguns quadros", () => {
    mockMedia(FINE);
    render(<CustomCursor />);
    pointerMove(window, 0, 0);

    pointerMove(window, 100, 0);
    expect(dot().style.transform).toBe("translate(100px, 0px)");
    expect(ring().style.transform).toBe("translate(0px, 0px)");

    act(() => {
      vi.advanceTimersToNextFrame();
    });
    expect(ring().style.transform).toBe("translate(20px, 0px)");

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(ring().style.transform).toBe("translate(100px, 0px)");
  });

  it("com movimento reduzido o anel acompanha sem inércia", () => {
    mockMedia(FINE);
    render(
      <MotionConfig reducedMotion="always">
        <CustomCursor />
      </MotionConfig>,
    );
    pointerMove(window, 0, 0);

    pointerMove(window, 100, 0);
    act(() => {
      vi.advanceTimersToNextFrame();
    });

    expect(ring().style.transform).toBe("translate(100px, 0px)");
  });

  it("marca clicável, campo de texto e padrão conforme o que está sob o ponteiro", () => {
    mockMedia(FINE);
    render(
      <>
        <CustomCursor />
        <button id="b">ok</button>
        <input id="i" type="text" />
        <p id="p">texto</p>
      </>,
    );

    pointerMove(document.getElementById("b") as Element, 1, 1);
    expect(host()).toHaveAttribute("data-target", "hot");

    pointerMove(document.getElementById("i") as Element, 2, 2);
    expect(host()).toHaveAttribute("data-target", "text");

    pointerMove(document.getElementById("p") as Element, 3, 3);
    expect(host()).toHaveAttribute("data-target", "default");
  });

  it("marca o botão pressionado e solta ao levantar", () => {
    mockMedia(FINE);
    render(<CustomCursor />);
    pointerMove(window, 5, 5);

    act(() => {
      window.dispatchEvent(new MouseEvent("pointerdown"));
    });
    expect(host()).toHaveAttribute("data-down");

    act(() => {
      window.dispatchEvent(new MouseEvent("pointerup"));
    });
    expect(host()).not.toHaveAttribute("data-down");
  });

  it("some ao sair da janela e volta ao mexer", () => {
    mockMedia(FINE);
    render(<CustomCursor />);
    pointerMove(window, 5, 5);

    act(() => {
      document.documentElement.dispatchEvent(new MouseEvent("pointerleave"));
    });
    expect(host()).not.toHaveAttribute("data-active");

    pointerMove(window, 6, 6);
    expect(host()).toHaveAttribute("data-active");
  });

  it("ao desmontar, devolve o cursor nativo e para de ouvir o mouse", () => {
    mockMedia(FINE);
    const { unmount } = render(<CustomCursor />);
    pointerMove(window, 5, 5);

    unmount();

    expect(
      document.documentElement.hasAttribute(NATIVE_CURSOR_HIDDEN_ATTRIBUTE),
    ).toBe(false);
    pointerMove(window, 50, 50);
    expect(
      document.documentElement.hasAttribute(NATIVE_CURSOR_HIDDEN_ATTRIBUTE),
    ).toBe(false);
  });
});
