import { act, renderHook } from "@testing-library/react";
import { MotionConfig } from "motion/react";
import { type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import useTheme from "@/hooks/useTheme";

describe("useTheme", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("dark");
    localStorage.clear();
  });

  afterEach(() => {
    document.documentElement.classList.remove("dark");
    localStorage.clear();
  });

  it("lê o tema inicial a partir da classe já aplicada na <html>", () => {
    document.documentElement.classList.add("dark");

    const { result } = renderHook(() => useTheme());

    expect(result.current.theme).toBe("dark");
  });

  it("alterna de light pra dark, aplicando a classe e persistindo em localStorage", () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe("light");

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.theme).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(localStorage.getItem("theme")).toBe("dark");
  });

  it("alterna de volta pra light, removendo a classe e persistindo", () => {
    document.documentElement.classList.add("dark");
    const { result } = renderHook(() => useTheme());

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.theme).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(localStorage.getItem("theme")).toBe("light");
  });

  it("mantém duas instâncias do hook sincronizadas sem Context", () => {
    const first = renderHook(() => useTheme());
    const second = renderHook(() => useTheme());

    act(() => {
      first.result.current.toggleTheme();
    });

    expect(second.result.current.theme).toBe("dark");
  });

  describe("com View Transitions", () => {
    let finish: () => void;
    const start = vi.fn();

    beforeEach(() => {
      const finished = new Promise<void>((resolve) => {
        finish = resolve;
      });
      start.mockImplementation((callback: () => void) => {
        callback();
        return { ready: Promise.resolve(), finished };
      });
      Object.assign(document, { startViewTransition: start });
      Element.prototype.animate = vi.fn() as never;
    });

    afterEach(async () => {
      finish();
      await Promise.resolve();
      await Promise.resolve();
      Reflect.deleteProperty(document, "startViewTransition");
      start.mockReset();
    });

    it("troca o tema dentro da transição e persiste o estado final", () => {
      const { result } = renderHook(() => useTheme());

      act(() => {
        result.current.toggleTheme({ x: 10, y: 20 });
      });

      expect(start).toHaveBeenCalledTimes(1);
      expect(result.current.theme).toBe("dark");
      expect(localStorage.getItem("theme")).toBe("dark");
    });

    it("ignora um novo clique enquanto a transição corre", async () => {
      const { result } = renderHook(() => useTheme());

      act(() => {
        result.current.toggleTheme({ x: 10, y: 20 });
      });
      act(() => {
        result.current.toggleTheme({ x: 10, y: 20 });
      });

      expect(start).toHaveBeenCalledTimes(1);
      expect(result.current.theme).toBe("dark");

      finish();
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      act(() => {
        result.current.toggleTheme({ x: 10, y: 20 });
      });
      expect(result.current.theme).toBe("light");
    });

    it("sem origem, usa a do botão de tema (ou o centro da tela)", () => {
      const { result } = renderHook(() => useTheme());

      act(() => {
        result.current.toggleTheme();
      });

      expect(start).toHaveBeenCalledTimes(1);
    });

    it("com movimento reduzido, troca direto, sem transição", () => {
      const wrapper = ({ children }: { children: ReactNode }) => (
        <MotionConfig reducedMotion="always">{children}</MotionConfig>
      );
      const { result } = renderHook(() => useTheme(), { wrapper });

      act(() => {
        result.current.toggleTheme({ x: 10, y: 20 });
      });

      expect(start).not.toHaveBeenCalled();
      expect(result.current.theme).toBe("dark");
      expect(localStorage.getItem("theme")).toBe("dark");
    });
  });

  it("sem a API de View Transitions, troca direto", () => {
    const { result } = renderHook(() => useTheme());

    act(() => {
      result.current.toggleTheme({ x: 10, y: 20 });
    });

    expect(result.current.theme).toBe("dark");
  });
});
