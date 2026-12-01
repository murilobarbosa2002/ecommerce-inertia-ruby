import { act, fireEvent, render } from "@testing-library/react";
import { MotionConfig } from "motion/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import SceneBackground from "@/components/admin/scene-background/SceneBackground";

function fakeGl(options: { compiles?: boolean; links?: boolean } = {}) {
  const { compiles = true, links = true } = options;

  return {
    VERTEX_SHADER: 1,
    FRAGMENT_SHADER: 2,
    COMPILE_STATUS: 3,
    LINK_STATUS: 4,
    TRIANGLES: 5,
    createShader: vi.fn(() => ({})),
    shaderSource: vi.fn(),
    compileShader: vi.fn(),
    getShaderParameter: vi.fn(() => compiles),
    deleteShader: vi.fn(),
    createProgram: vi.fn(() => ({})),
    attachShader: vi.fn(),
    linkProgram: vi.fn(),
    getProgramParameter: vi.fn(() => links),
    deleteProgram: vi.fn(),
    useProgram: vi.fn(),
    getUniformLocation: vi.fn((_program: unknown, name: string) => name),
    viewport: vi.fn(),
    uniform1f: vi.fn(),
    uniform2f: vi.fn(),
    uniform3f: vi.fn(),
    drawArrays: vi.fn(),
  };
}

type FakeGl = ReturnType<typeof fakeGl>;

let gl: FakeGl;
let supported = true;
let frames: FrameRequestCallback[];
const originalGetContext = Object.getOwnPropertyDescriptor(
  HTMLCanvasElement.prototype,
  "getContext",
);

const host = (): HTMLElement => {
  const element = document.querySelector<HTMLElement>(
    "[data-scene-background]",
  );
  if (!element) throw new Error("fundo não encontrado");
  return element;
};
const canvas = (): HTMLCanvasElement => {
  const element = host().querySelector("canvas");
  if (!element) throw new Error("canvas não encontrado");
  return element;
};
const lastUniform = (calls: unknown[][], name: string): unknown[] => {
  const matching = calls.filter(([location]) => location === name);
  return matching[matching.length - 1] ?? [];
};

function runFrame(now = 1000) {
  const pending = frames.splice(0);
  act(() => {
    pending.forEach((callback) => {
      callback(now);
    });
  });
}

beforeEach(() => {
  frames = [];
  gl = fakeGl();
  vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
    frames.push(callback);
    return frames.length;
  });
  vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => undefined);
  supported = true;
  Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
    configurable: true,
    writable: true,
    value: (type: string) => (type === "webgl2" && supported ? gl : null),
  });
  document.documentElement.classList.remove("dark");
});

afterEach(() => {
  if (originalGetContext) {
    Object.defineProperty(
      HTMLCanvasElement.prototype,
      "getContext",
      originalGetContext,
    );
  }
  vi.restoreAllMocks();
  document.documentElement.classList.remove("dark");
});

describe("Prisma (fundo WebGL2) e seus fallbacks", () => {
  it("com WebGL2, ativa a cena, esconde o fallback em CSS e desenha", () => {
    render(<SceneBackground />);

    expect(host()).toHaveAttribute("data-scene-webgl");
    expect(gl.drawArrays).toHaveBeenCalledWith(5, 0, 3);
  });

  it("usa 85% da resolução, com DPR limitado a 1,5", () => {
    vi.stubGlobal("devicePixelRatio", 3);
    vi.stubGlobal("innerWidth", 1000);
    vi.stubGlobal("innerHeight", 600);

    render(<SceneBackground />);

    expect(canvas().width).toBe(Math.floor(1000 * 1.5 * 0.85));
    expect(canvas().height).toBe(Math.floor(600 * 1.5 * 0.85));
    vi.unstubAllGlobals();
  });

  it("sem WebGL2, fica no fallback em CSS, sem quebrar", () => {
    supported = false;

    render(<SceneBackground />);

    expect(host()).not.toHaveAttribute("data-scene-webgl");
    expect(host().querySelector(".scene-blob-1")).toBeInTheDocument();
  });

  it("shader que não compila cai no fallback em CSS", () => {
    gl = fakeGl({ compiles: false });

    render(<SceneBackground />);

    expect(host()).not.toHaveAttribute("data-scene-webgl");
    expect(gl.drawArrays).not.toHaveBeenCalled();
  });

  it("programa que não liga cai no fallback em CSS", () => {
    gl = fakeGl({ links: false });

    render(<SceneBackground />);

    expect(host()).not.toHaveAttribute("data-scene-webgl");
  });

  it("anima por quadro e para quando a aba fica oculta", () => {
    render(<SceneBackground />);
    const drawn = gl.drawArrays.mock.calls.length;

    runFrame();
    expect(gl.drawArrays.mock.calls.length).toBe(drawn + 1);
    expect(frames).toHaveLength(1);

    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: true,
    });
    runFrame();

    expect(gl.drawArrays.mock.calls.length).toBe(drawn + 1);
    expect(frames).toHaveLength(0);

    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: false,
    });
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    expect(frames).toHaveLength(1);
  });

  it("com movimento reduzido, desenha um quadro parado no tempo fixo e não anima", () => {
    render(
      <MotionConfig reducedMotion="always">
        <SceneBackground />
      </MotionConfig>,
    );

    expect(host()).toHaveAttribute("data-scene-webgl");
    expect(lastUniform(gl.uniform1f.mock.calls, "uT")[1]).toBe(20);
    expect(frames).toHaveLength(0);
  });

  it("a troca de tema redesenha na hora, com o uniforme do tema novo", () => {
    render(<SceneBackground />);
    expect(lastUniform(gl.uniform1f.mock.calls, "uDark")[1]).toBe(0);

    act(() => {
      document.documentElement.classList.add("dark");
    });

    return Promise.resolve().then(() => {
      expect(lastUniform(gl.uniform1f.mock.calls, "uDark")[1]).toBe(1);
    });
  });

  it("o cursor desloca a câmera; toque não", () => {
    render(<SceneBackground />);
    vi.stubGlobal("innerWidth", 1000);
    vi.stubGlobal("innerHeight", 500);

    fireEvent.pointerMove(window, {
      clientX: 1000,
      clientY: 0,
      pointerType: "mouse",
    });
    for (let i = 0; i < 5; i += 1) runFrame(1000 + i * 16);
    const moved = lastUniform(gl.uniform3f.mock.calls, "uM");
    expect(moved[1]).toBeGreaterThan(0);
    expect(moved[2]).toBeGreaterThan(0);
    vi.unstubAllGlobals();
  });

  it("ignora ponteiro de toque", () => {
    render(<SceneBackground />);

    fireEvent.pointerMove(window, {
      clientX: 900,
      clientY: 10,
      pointerType: "touch",
    });
    for (let i = 0; i < 5; i += 1) runFrame(1000 + i * 16);

    expect(lastUniform(gl.uniform3f.mock.calls, "uM")[1]).toBe(0);
  });

  describe("perda e restauração do contexto", () => {
    it("na perda, cancela o evento padrão e volta ao fundo em CSS", () => {
      render(<SceneBackground />);
      const lost = new Event("webglcontextlost", { cancelable: true });

      act(() => {
        canvas().dispatchEvent(lost);
      });

      expect(lost.defaultPrevented).toBe(true);
      expect(host()).not.toHaveAttribute("data-scene-webgl");
    });

    it("não desenha com o contexto perdido", () => {
      render(<SceneBackground />);
      act(() => {
        canvas().dispatchEvent(
          new Event("webglcontextlost", { cancelable: true }),
        );
      });
      const drawn = gl.drawArrays.mock.calls.length;

      runFrame();

      expect(gl.drawArrays.mock.calls.length).toBe(drawn);
    });

    it("na restauração, recria o programa e volta à cena", () => {
      render(<SceneBackground />);
      act(() => {
        canvas().dispatchEvent(
          new Event("webglcontextlost", { cancelable: true }),
        );
      });
      const programs = gl.createProgram.mock.calls.length;
      const drawn = gl.drawArrays.mock.calls.length;

      act(() => {
        canvas().dispatchEvent(new Event("webglcontextrestored"));
      });

      expect(host()).toHaveAttribute("data-scene-webgl");
      expect(gl.createProgram.mock.calls.length).toBe(programs + 1);
      expect(gl.drawArrays.mock.calls.length).toBeGreaterThan(drawn);
    });
  });

  it("ao desmontar, solta o programa e os ouvintes", () => {
    const { unmount } = render(<SceneBackground />);
    const removeWindow = vi.spyOn(window, "removeEventListener");

    unmount();

    expect(gl.deleteProgram).toHaveBeenCalled();
    expect(removeWindow).toHaveBeenCalledWith(
      "pointermove",
      expect.any(Function),
    );
    expect(removeWindow).toHaveBeenCalledWith("resize", expect.any(Function));
  });
});
