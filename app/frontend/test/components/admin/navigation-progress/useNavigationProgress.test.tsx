import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import useNavigationProgress, {
  SHOW_DELAY_MS,
} from "@/components/admin/navigation-progress/useNavigationProgress";

describe("useNavigationProgress", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("não aparece numa navegação mais rápida que o atraso mínimo", () => {
    const { result } = renderHook(() => useNavigationProgress());

    act(() => {
      result.current.start();
      vi.advanceTimersByTime(SHOW_DELAY_MS - 1);
      result.current.finish();
    });
    expect(result.current.state).toEqual({ visible: false, value: 0 });

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current.state).toEqual({ visible: false, value: 0 });
  });

  it("aparece depois do atraso, começando em 12%", () => {
    const { result } = renderHook(() => useNavigationProgress());

    act(() => {
      result.current.start();
      vi.advanceTimersByTime(SHOW_DELAY_MS);
    });

    expect(result.current.state).toEqual({ visible: true, value: 0.12 });
  });

  it("sobe devagar e nunca passa de 90% enquanto espera", () => {
    const { result } = renderHook(() => useNavigationProgress());

    act(() => {
      result.current.start();
      vi.advanceTimersByTime(SHOW_DELAY_MS + 180 * 3);
    });
    expect(result.current.state.value).toBeGreaterThan(0.12);

    act(() => {
      vi.advanceTimersByTime(60_000);
    });
    expect(result.current.state.value).toBeLessThanOrEqual(0.9);
  });

  it("conclui em 100%, some e volta a zero", () => {
    const { result } = renderHook(() => useNavigationProgress());

    act(() => {
      result.current.start();
      vi.advanceTimersByTime(SHOW_DELAY_MS + 400);
      result.current.finish();
    });
    expect(result.current.state).toEqual({ visible: true, value: 1 });

    act(() => {
      vi.advanceTimersByTime(320);
    });
    expect(result.current.state).toEqual({ visible: false, value: 1 });

    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(result.current.state).toEqual({ visible: false, value: 0 });
  });

  it("visitas sobrepostas contam como uma espera só", () => {
    const { result } = renderHook(() => useNavigationProgress());

    act(() => {
      result.current.start();
      result.current.start();
      vi.advanceTimersByTime(SHOW_DELAY_MS + 200);
      result.current.finish();
    });
    expect(result.current.state.value).toBeLessThan(1);

    act(() => {
      result.current.finish();
    });
    expect(result.current.state.value).toBe(1);
  });

  it("uma navegação nova depois de concluir reinicia a barra", () => {
    const { result } = renderHook(() => useNavigationProgress());

    act(() => {
      result.current.start();
      vi.advanceTimersByTime(SHOW_DELAY_MS);
      result.current.finish();
      vi.advanceTimersByTime(100);
      result.current.start();
      vi.advanceTimersByTime(2000);
    });

    expect(result.current.state.visible).toBe(true);
    expect(result.current.state.value).toBeLessThan(1);
  });

  it("limpa os temporizadores ao desmontar", () => {
    const { result, unmount } = renderHook(() => useNavigationProgress());

    act(() => {
      result.current.start();
    });
    unmount();

    expect(vi.getTimerCount()).toBe(0);
  });
});
