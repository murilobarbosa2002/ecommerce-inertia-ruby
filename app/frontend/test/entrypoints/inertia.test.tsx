import { render, screen } from "@testing-library/react";
import { MotionConfigContext } from "motion/react";
import { type ReactElement, useContext } from "react";
import { beforeAll, describe, expect, it, vi } from "vitest";

type WithApp = (app: ReactElement) => ReactElement;

const { createInertiaApp, on, dismissBootScreen } = vi.hoisted(() => ({
  createInertiaApp: vi.fn<
    (options: { withApp?: WithApp; progress?: false }) => Promise<void>
  >(() => Promise.resolve()),
  on: vi.fn(() => vi.fn()),
  dismissBootScreen: vi.fn(),
}));

vi.mock("@inertiajs/react", () => ({ createInertiaApp, router: { on } }));
vi.mock("@/lib/bootScreen", () => ({ dismissBootScreen }));

function ReducedMotionPolicy() {
  const { reducedMotion } = useContext(MotionConfigContext);
  return <span data-testid="policy">{reducedMotion}</span>;
}

type InertiaOptions = Parameters<typeof createInertiaApp>[0];

let options: InertiaOptions;
let dismissCalls = 0;

describe("entrypoint do Inertia", () => {
  beforeAll(async () => {
    await import("@/entrypoints/inertia");
    options = createInertiaApp.mock.calls[0][0];
    await Promise.resolve();
    dismissCalls = dismissBootScreen.mock.calls.length;
  });

  it("envolve o app inteiro na política de prefers-reduced-motion", () => {
    const withApp = options.withApp;
    expect(withApp).toBeTypeOf("function");

    render(withApp ? withApp(<ReducedMotionPolicy />) : <span />);

    expect(screen.getByTestId("policy")).toHaveTextContent("user");
  });

  it("desliga a barra de progresso padrão do Inertia", () => {
    expect(options.progress).toBe(false);
  });

  it("monta a barra de progresso própria ao lado do app", () => {
    render(options.withApp ? options.withApp(<span>app</span>) : <span />);

    expect(on).toHaveBeenCalledWith("start", expect.any(Function));
    expect(on).toHaveBeenCalledWith("finish", expect.any(Function));
  });

  it("some com a tela de carregamento inicial quando o app monta", () => {
    expect(dismissCalls).toBe(1);
  });
});
