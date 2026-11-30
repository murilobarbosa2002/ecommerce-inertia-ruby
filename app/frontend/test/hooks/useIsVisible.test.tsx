import { act, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import useIsVisible from "@/hooks/useIsVisible";

let notify: (isIntersecting: boolean) => void = () => undefined;
const disconnect = vi.fn();

class FakeIntersectionObserver {
  constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
    notify = (isIntersecting) => {
      callback([{ isIntersecting }]);
    };
  }
  observe = vi.fn();
  disconnect = disconnect;
}

function Probe() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useIsVisible(ref);
  return (
    <div ref={ref} data-testid="probe">
      {String(visible)}
    </div>
  );
}

describe("useIsVisible", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    disconnect.mockClear();
  });

  it("acompanha a entrada e a saída da tela", () => {
    vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
    render(<Probe />);
    expect(screen.getByTestId("probe")).toHaveTextContent("false");

    act(() => {
      notify(true);
    });
    expect(screen.getByTestId("probe")).toHaveTextContent("true");

    act(() => {
      notify(false);
    });
    expect(screen.getByTestId("probe")).toHaveTextContent("false");
  });

  it("para de observar ao desmontar", () => {
    vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
    const { unmount } = render(<Probe />);

    unmount();

    expect(disconnect).toHaveBeenCalled();
  });

  it("sem IntersectionObserver, assume visível", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    render(<Probe />);

    expect(screen.getByTestId("probe")).toHaveTextContent("true");
  });
});
