import { render, screen } from "@testing-library/react";
import { MotionConfigContext } from "motion/react";
import { type ReactElement, useContext } from "react";
import { describe, expect, it, vi } from "vitest";

type WithApp = (app: ReactElement) => ReactElement;

const { createInertiaApp } = vi.hoisted(() => ({
  createInertiaApp: vi.fn<(options: { withApp?: WithApp }) => Promise<void>>(
    () => Promise.resolve(),
  ),
}));

vi.mock("@inertiajs/react", () => ({ createInertiaApp }));

function ReducedMotionPolicy() {
  const { reducedMotion } = useContext(MotionConfigContext);
  return <span data-testid="policy">{reducedMotion}</span>;
}

describe("entrypoint do Inertia", () => {
  it("envolve o app inteiro na política de prefers-reduced-motion", async () => {
    await import("@/entrypoints/inertia");

    const [options] = createInertiaApp.mock.calls[0];
    const withApp = options.withApp;
    expect(withApp).toBeTypeOf("function");

    render(withApp ? withApp(<ReducedMotionPolicy />) : <span />);

    expect(screen.getByTestId("policy")).toHaveTextContent("user");
  });
});
