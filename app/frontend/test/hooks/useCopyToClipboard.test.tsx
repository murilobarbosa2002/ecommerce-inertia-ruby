import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import useCopyToClipboard from "@/hooks/useCopyToClipboard";

const writeText = vi.fn<(text: string) => Promise<void>>();

beforeEach(() => {
  writeText.mockReset().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("useCopyToClipboard", () => {
  it("começa sem ter copiado nada", () => {
    const { result } = renderHook(() => useCopyToClipboard("abc"));

    expect(result.current.copied).toBe(false);
    expect(writeText).not.toHaveBeenCalled();
  });

  it("copia o texto para a área de transferência e marca como copiado", async () => {
    const { result } = renderHook(() => useCopyToClipboard("abc-123"));

    await act(async () => {
      result.current.copy();
      await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledWith("abc-123");
    expect(result.current.copied).toBe(true);
  });

  it("volta ao estado inicial depois de 2 segundos", async () => {
    const { result } = renderHook(() => useCopyToClipboard("abc"));

    await act(async () => {
      result.current.copy();
      await Promise.resolve();
    });
    act(() => {
      vi.advanceTimersByTime(1999);
    });
    expect(result.current.copied).toBe(true);

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current.copied).toBe(false);
  });

  it("não marca como copiado quando a área de transferência recusa", async () => {
    writeText.mockRejectedValue(new Error("negado"));
    const { result } = renderHook(() => useCopyToClipboard("abc"));

    await act(async () => {
      result.current.copy();
      await Promise.resolve();
    });

    expect(result.current.copied).toBe(false);
  });
});
