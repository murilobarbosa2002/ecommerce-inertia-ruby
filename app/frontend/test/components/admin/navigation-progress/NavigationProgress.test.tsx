import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import NavigationProgress from "@/components/admin/navigation-progress/NavigationProgress";
import NavigationProgressBar from "@/components/admin/navigation-progress/NavigationProgressBar";

const { on } = vi.hoisted(() => ({ on: vi.fn() }));

vi.mock("@inertiajs/react", () => ({ router: { on } }));

describe("NavigationProgressBar", () => {
  it("é decorativa e escala o preenchimento pelo valor", () => {
    const { container } = render(<NavigationProgressBar visible value={0.5} />);

    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    expect(
      container.querySelector<HTMLElement>("[data-progress-fill]")?.style
        .transform,
    ).toBe("scaleX(0.5)");
  });

  it("invisível, não anima o preenchimento", () => {
    const { container } = render(
      <NavigationProgressBar visible={false} value={0} />,
    );

    expect(container.firstChild).toHaveAttribute("data-progress", "hidden");
    expect(
      container.querySelector<HTMLElement>("[data-progress-fill]")?.style
        .transition,
    ).toBe("none");
  });

  it("no contêiner da galeria, fica absoluta em vez de fixa", () => {
    const { container } = render(
      <NavigationProgressBar visible value={0.3} placement="container" />,
    );

    expect(container.firstChild).toHaveClass("absolute");
    expect(container.firstChild).not.toHaveClass("fixed");
  });
});

describe("NavigationProgress", () => {
  const handlers: Record<string, () => void> = {};
  const unsubscribe = vi.fn();

  beforeEach(() => {
    vi.useFakeTimers();
    on.mockImplementation((event: string, handler: () => void) => {
      handlers[event] = handler;
      return unsubscribe;
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    on.mockReset();
    unsubscribe.mockReset();
  });

  it("liga a barra aos eventos start e finish do roteador", () => {
    const { container } = render(<NavigationProgress />);

    expect(on).toHaveBeenCalledWith("start", expect.any(Function));
    expect(on).toHaveBeenCalledWith("finish", expect.any(Function));

    act(() => {
      handlers.start();
      vi.advanceTimersByTime(200);
    });
    expect(container.firstChild).toHaveAttribute("data-progress", "visible");

    act(() => {
      handlers.finish();
      vi.advanceTimersByTime(400);
    });
    expect(container.firstChild).toHaveAttribute("data-progress", "hidden");
  });

  it("cancela as duas assinaturas ao desmontar", () => {
    const { unmount } = render(<NavigationProgress />);

    unmount();

    expect(unsubscribe).toHaveBeenCalledTimes(2);
  });
});
