import { renderHook } from "@testing-library/react";
import { MotionConfig } from "motion/react";
import { type ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import useMotionDisabled from "@/hooks/useMotionDisabled";

const { reducedMock } = vi.hoisted(() => ({ reducedMock: vi.fn() }));

vi.mock("motion/react", async (importOriginal) => ({
  ...(await importOriginal<typeof import("motion/react")>()),
  useReducedMotion: reducedMock,
}));

function wrapper(policy: "always" | "never" | "user") {
  return function Wrapper({ children }: { children: ReactNode }) {
    return <MotionConfig reducedMotion={policy}>{children}</MotionConfig>;
  };
}

describe("useMotionDisabled", () => {
  afterEach(() => {
    reducedMock.mockReset();
  });

  it("desliga quando o sistema pede movimento reduzido", () => {
    reducedMock.mockReturnValue(true);

    const { result } = renderHook(() => useMotionDisabled());

    expect(result.current).toBe(true);
  });

  it("desliga quando o MotionConfig força 'always', mesmo sem preferência do sistema", () => {
    reducedMock.mockReturnValue(false);

    const { result } = renderHook(() => useMotionDisabled(), {
      wrapper: wrapper("always"),
    });

    expect(result.current).toBe(true);
  });

  it("fica ligado sem preferência do sistema e sem 'always'", () => {
    reducedMock.mockReturnValue(false);

    const { result } = renderHook(() => useMotionDisabled(), {
      wrapper: wrapper("user"),
    });

    expect(result.current).toBe(false);
  });
});
