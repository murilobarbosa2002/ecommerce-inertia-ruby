import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { MotionConfig } from "motion/react";
import { type ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import LightRibbons from "@/components/motion/LightRibbons";
import Odometer from "@/components/motion/Odometer";
import Sparkline from "@/components/motion/Sparkline";

let notify: (isIntersecting: boolean) => void = () => undefined;

class FakeIntersectionObserver {
  constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
    notify = (isIntersecting) => {
      callback([{ isIntersecting }]);
    };
  }
  observe = vi.fn();
  disconnect = vi.fn();
}

function reduced(children: ReactNode) {
  return <MotionConfig reducedMotion="always">{children}</MotionConfig>;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Odometer", () => {
  it("expõe o valor final ao leitor de tela e esconde as colunas", () => {
    const { container } = render(<Odometer value={128} />);

    expect(screen.getByText("128")).toHaveClass("sr-only");
    expect(container.querySelector("[aria-hidden='true']")).not.toBeNull();
  });

  it("rola cada coluna até o algarismo, com 90ms de atraso entre elas", async () => {
    const { container } = render(<Odometer value="128" />);

    await waitFor(() => {
      const columns = container.querySelectorAll<HTMLElement>(
        "[data-odometer='digit']",
      );
      expect(columns[0].style.transform).toBe("translateY(-1.2em)");
      expect(columns[1].style.transform).toBe("translateY(-2.4em)");
      expect(columns[2].style.transform).toBe("translateY(-9.6em)");
    });

    const columns = container.querySelectorAll<HTMLElement>(
      "[data-odometer='digit']",
    );
    expect(columns[0].style.transitionDelay).toBe("0ms");
    expect(columns[1].style.transitionDelay).toBe("90ms");
    expect(columns[2].style.transitionDelay).toBe("180ms");
  });

  it("começa no zero antes de rolar", () => {
    const { container } = render(<Odometer value="7" />);

    const column = container.querySelector<HTMLElement>(
      "[data-odometer='digit']",
    );
    expect(column?.style.transform).toBe("translateY(0em)");
  });

  it("mantém caracteres que não são dígitos fixos", () => {
    const { container } = render(<Odometer value="1,5%" />);

    expect(container.querySelectorAll("[data-odometer='digit']")).toHaveLength(
      2,
    );
    expect(container.textContent).toContain(",");
    expect(container.textContent).toContain("%");
  });

  it("com movimento reduzido, mostra o valor final na hora, sem transição", () => {
    const { container } = render(reduced(<Odometer value="128" />));

    const column = container.querySelector<HTMLElement>(
      "[data-odometer='digit']",
    );
    expect(column?.style.transform).toBe("translateY(-1.2em)");
    expect(column?.style.transitionDuration).toBe("0ms");
  });

  it("ao ligar o movimento reduzido com o odômetro ainda parado no zero, mostra o valor final", () => {
    const view = render(
      <MotionConfig reducedMotion="never">
        <Odometer value="128" />
      </MotionConfig>,
    );

    view.rerender(
      <MotionConfig reducedMotion="always">
        <Odometer value="128" />
      </MotionConfig>,
    );

    const column = view.container.querySelector<HTMLElement>(
      "[data-odometer='digit']",
    );
    expect(column?.style.transform).toBe("translateY(-1.2em)");
  });
});

describe("Sparkline", () => {
  it("expõe um rótulo acessível e esconde o desenho", () => {
    vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
    const { container } = render(
      <Sparkline values={[1, 3, 2, 5]} label="Logins em alta" />,
    );

    expect(
      screen.getByRole("img", { name: "Logins em alta" }),
    ).toBeInTheDocument();
    expect(container.querySelector("svg")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("fica recortado até entrar na tela, depois se revela", () => {
    vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
    const { container } = render(
      <Sparkline values={[1, 3, 2, 5]} label="Logins em alta" />,
    );
    const svg = container.querySelector("svg");

    expect(svg).toHaveAttribute("data-sparkline", "hidden");

    act(() => {
      notify(true);
    });
    expect(svg).toHaveAttribute("data-sparkline", "revealed");

    act(() => {
      notify(false);
    });
    expect(svg).toHaveAttribute("data-sparkline", "revealed");
  });

  it("pausa o pulso do ponto fora da tela", () => {
    vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
    const { container } = render(
      <Sparkline values={[1, 3, 2, 5]} label="Logins em alta" />,
    );
    const pulse = container.querySelector<HTMLElement>(
      "[data-sparkline='pulse']",
    );

    expect(pulse?.style.animationPlayState).toBe("paused");

    act(() => {
      notify(true);
    });
    expect(pulse?.style.animationPlayState).toBe("running");
  });

  it("com movimento reduzido, mostra o gráfico pronto e sem pulso", () => {
    vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
    const { container } = render(
      reduced(<Sparkline values={[1, 3, 2, 5]} label="Logins em alta" />),
    );

    expect(container.querySelector("svg")).toHaveAttribute(
      "data-sparkline",
      "revealed",
    );
    expect(container.querySelector("[data-sparkline='pulse']")).toBeNull();
  });

  it("não renderiza com menos de dois pontos", () => {
    const { container } = render(<Sparkline values={[1]} label="Sem dados" />);

    expect(container).toBeEmptyDOMElement();
  });
});

describe("LightRibbons", () => {
  function renderInHost() {
    const view = render(
      <div data-testid="host">
        <LightRibbons />
      </div>,
    );
    const host = screen.getByTestId("host");
    host.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 200, height: 100 }) as DOMRect;
    return { ...view, host };
  }

  it("é decorativa: escondida do leitor de tela", () => {
    vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
    const { container } = renderInHost();

    expect(container.querySelector("svg")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("curva as fitas na direção do cursor e solta ao sair", () => {
    vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
    const { container, host } = renderInHost();
    const svg = container.querySelector("svg");

    fireEvent.pointerMove(host, {
      clientX: 100,
      clientY: 100,
      pointerType: "mouse",
    });
    expect(svg?.style.getPropertyValue("--bend")).toBe("1");

    fireEvent.pointerLeave(host);
    expect(svg?.style.getPropertyValue("--bend")).toBe("0");
  });

  it("ignora toque", () => {
    vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
    const { container, host } = renderInHost();

    fireEvent.pointerMove(host, {
      clientX: 100,
      clientY: 100,
      pointerType: "touch",
    });

    expect(
      container.querySelector("svg")?.style.getPropertyValue("--bend"),
    ).toBe("");
  });

  it("pausa as ondas fora da tela", () => {
    vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
    const { container } = renderInHost();
    const svg = container.querySelector("svg");

    expect(svg).toHaveAttribute("data-ribbons", "paused");

    act(() => {
      notify(true);
    });
    expect(svg).toHaveAttribute("data-ribbons", "running");
  });

  it("remove os ouvintes do cabeçalho ao desmontar", () => {
    vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
    const { host, unmount } = renderInHost();
    const remove = vi.spyOn(host, "removeEventListener");

    unmount();

    expect(remove).toHaveBeenCalledWith("pointermove", expect.any(Function));
    expect(remove).toHaveBeenCalledWith("pointerleave", expect.any(Function));
  });

  it("com movimento reduzido, nem monta", () => {
    const { container } = render(reduced(<LightRibbons />));

    expect(container.querySelector("svg")).toBeNull();
  });
});
