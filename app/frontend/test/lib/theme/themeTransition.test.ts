import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  centerOf,
  defaultOrigin,
  farthestCornerRadius,
  isThemeTransitionRunning,
  runThemeTransition,
  supportsViewTransitions,
} from "@/lib/theme/themeTransition";

type AnimateCall = (
  keyframes: { clipPath?: string[]; "--theme-ring-r"?: string[] },
  options: { pseudoElement?: string; duration: number },
) => void;

interface Deferred {
  promise: Promise<void>;
  resolve: () => void;
  reject: () => void;
}

function deferred(): Deferred {
  const handlers = {
    resolve: (): undefined => undefined,
    reject: (): undefined => undefined,
  };
  const promise = new Promise<void>((res, rej) => {
    handlers.resolve = () => {
      res();
    };
    handlers.reject = () => {
      rej(new Error("abortada"));
    };
  });

  return { promise, ...handlers };
}

describe("farthestCornerRadius", () => {
  it("é a distância da origem ao canto mais distante da tela", () => {
    expect(
      farthestCornerRadius({ x: 0, y: 0 }, { width: 300, height: 400 }),
    ).toBe(500);
    expect(
      farthestCornerRadius({ x: 300, y: 400 }, { width: 300, height: 400 }),
    ).toBe(500);
  });

  it("do centro, é metade da diagonal", () => {
    expect(
      farthestCornerRadius({ x: 150, y: 200 }, { width: 300, height: 400 }),
    ).toBe(250);
  });
});

describe("centerOf", () => {
  it("devolve o centro do retângulo do elemento", () => {
    const element = document.createElement("button");
    element.getBoundingClientRect = () =>
      ({ left: 100, top: 20, width: 40, height: 40 }) as DOMRect;

    expect(centerOf(element)).toEqual({ x: 120, y: 40 });
  });
});

describe("defaultOrigin", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("usa o centro do botão de tema quando existe", () => {
    document.body.innerHTML = '<button data-theme-toggle=""></button>';
    const button = document.querySelector("[data-theme-toggle]");
    if (!button) throw new Error("sem botão");
    button.getBoundingClientRect = () =>
      ({ left: 10, top: 10, width: 20, height: 20 }) as DOMRect;

    expect(defaultOrigin()).toEqual({ x: 20, y: 20 });
  });

  it("sem botão de tema, usa o centro da tela", () => {
    expect(defaultOrigin()).toEqual({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    });
  });
});

describe("supportsViewTransitions", () => {
  afterEach(() => {
    Reflect.deleteProperty(document, "startViewTransition");
  });

  it("detecta a API", () => {
    expect(supportsViewTransitions()).toBe(false);

    Object.assign(document, { startViewTransition: vi.fn() });

    expect(supportsViewTransitions()).toBe(true);
  });
});

describe("runThemeTransition", () => {
  let ready: Deferred;
  let finished: Deferred;
  let animate: ReturnType<typeof vi.fn<AnimateCall>>;
  const start = vi.fn();

  beforeEach(() => {
    ready = deferred();
    finished = deferred();
    start.mockImplementation((callback: () => void) => {
      callback();
      return { ready: ready.promise, finished: finished.promise };
    });
    Object.assign(document, { startViewTransition: start });
    animate = vi.fn<AnimateCall>();
    Object.defineProperty(Element.prototype, "animate", {
      value: animate,
      configurable: true,
      writable: true,
    });
  });

  afterEach(async () => {
    finished.resolve();
    await finished.promise.catch(() => undefined);
    await Promise.resolve();
    Reflect.deleteProperty(document, "startViewTransition");
    Reflect.deleteProperty(Element.prototype, "animate");
    start.mockReset();
    document.body.innerHTML = "";
  });

  it("aplica o tema de forma síncrona dentro da transição", () => {
    const apply = vi.fn();

    runThemeTransition(apply, { x: 10, y: 10 });

    expect(start).toHaveBeenCalledWith(apply);
    expect(apply).toHaveBeenCalledTimes(1);
  });

  it("marca a transição como em andamento até ela terminar", async () => {
    runThemeTransition(vi.fn(), { x: 10, y: 10 });
    expect(isThemeTransitionRunning()).toBe(true);

    finished.resolve();
    await finished.promise;
    await Promise.resolve();

    expect(isThemeTransitionRunning()).toBe(false);
  });

  it("revela o tema novo por um círculo que cresce da origem em 720ms", async () => {
    runThemeTransition(vi.fn(), { x: 100, y: 50 });

    ready.resolve();
    await ready.promise;
    await Promise.resolve();

    const reveal = animate.mock.calls.find(
      ([, options]) => options.pseudoElement === "::view-transition-new(root)",
    );
    expect(reveal?.[0].clipPath?.[0]).toBe("circle(0px at 100px 50px)");
    expect(reveal?.[0].clipPath?.[1]).toMatch(
      /^circle\([\d.]+px at 100px 50px\)$/,
    );
    expect(reveal?.[1].duration).toBe(720);
  });

  it("anima o anel pela variável --theme-ring-r, na mesma thread do círculo", async () => {
    runThemeTransition(vi.fn(), { x: 100, y: 50 });

    ready.resolve();
    await ready.promise;
    await Promise.resolve();

    const ringCall = animate.mock.calls.findIndex(
      ([keyframes]) => "--theme-ring-r" in keyframes,
    );
    expect(ringCall).toBeGreaterThanOrEqual(0);
    expect(animate.mock.contexts[ringCall]).toBe(
      document.querySelector("[data-theme-ring]"),
    );
    expect(animate.mock.calls[ringCall][0]).not.toHaveProperty("transform");
  });

  it("posiciona o anel na origem pelas variáveis --theme-ring-x e --theme-ring-y", () => {
    runThemeTransition(vi.fn(), { x: 100, y: 50 });

    const ring = document.querySelector<HTMLElement>("[data-theme-ring]");
    expect(ring?.style.getPropertyValue("--theme-ring-x")).toBe("100px");
    expect(ring?.style.getPropertyValue("--theme-ring-y")).toBe("50px");
  });

  it("cria o anel escondido do leitor de tela e o remove ao terminar", async () => {
    runThemeTransition(vi.fn(), { x: 10, y: 10 });

    const ring = document.querySelector("[data-theme-ring]");
    expect(ring).toHaveAttribute("aria-hidden", "true");

    finished.resolve();
    await finished.promise;
    await Promise.resolve();

    expect(document.querySelector("[data-theme-ring]")).toBeNull();
  });

  it("se a transição for abortada, libera o gatilho e remove o anel", async () => {
    runThemeTransition(vi.fn(), { x: 10, y: 10 });

    ready.reject();
    finished.reject();
    await finished.promise.catch(() => undefined);
    await Promise.resolve();
    await Promise.resolve();

    expect(isThemeTransitionRunning()).toBe(false);
    expect(document.querySelector("[data-theme-ring]")).toBeNull();
  });
});
