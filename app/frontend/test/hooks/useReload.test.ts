import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import useReload from "@/hooks/useReload";

const originalLocation = window.location;

afterEach(() => {
  Object.defineProperty(window, "location", {
    value: originalLocation,
    configurable: true,
  });
});

describe("useReload", () => {
  it("recarrega a página inteira, não só os dados do Inertia", () => {
    const reload = vi.fn();
    Object.defineProperty(window, "location", {
      value: { reload },
      configurable: true,
    });

    renderHook(() => useReload()).result.current();

    expect(reload).toHaveBeenCalledTimes(1);
  });
});
