import { fireEvent, render, screen } from "@testing-library/react";
import { MotionConfig } from "motion/react";
import { type ReactNode } from "react";
import { describe, expect, it } from "vitest";

import GlowSurface from "@/components/motion/GlowSurface";
import Magnetic from "@/components/motion/Magnetic";
import ShineSweep from "@/components/motion/ShineSweep";
import TiltSurface from "@/components/motion/TiltSurface";

const RECT = {
  left: 0,
  top: 0,
  width: 200,
  height: 100,
  right: 200,
  bottom: 100,
  x: 0,
  y: 0,
  toJSON: () => ({}),
} as DOMRect;

function withRect(element: HTMLElement) {
  element.getBoundingClientRect = () => RECT;
  return element;
}

function buttonWrapper() {
  const wrapper = screen.getByRole("button").parentElement;
  if (!wrapper) throw new Error("Magnetic sem wrapper");
  return withRect(wrapper);
}

function reduced(children: ReactNode) {
  return <MotionConfig reducedMotion="always">{children}</MotionConfig>;
}

describe("GlowSurface", () => {
  it("escreve a posição do ponteiro em --mx e --my", () => {
    render(<GlowSurface>conteúdo</GlowSurface>);
    const surface = withRect(screen.getByText("conteúdo"));

    fireEvent.pointerMove(surface, {
      clientX: 50,
      clientY: 30,
      pointerType: "mouse",
    });

    expect(surface.style.getPropertyValue("--mx")).toBe("50px");
    expect(surface.style.getPropertyValue("--my")).toBe("30px");
  });

  it("ignora toque", () => {
    render(<GlowSurface>conteúdo</GlowSurface>);
    const surface = withRect(screen.getByText("conteúdo"));

    fireEvent.pointerMove(surface, {
      clientX: 50,
      clientY: 30,
      pointerType: "touch",
    });

    expect(surface.style.getPropertyValue("--mx")).toBe("");
  });

  it("renderiza as camadas decorativas escondidas do leitor de tela", () => {
    const { container } = render(<GlowSurface>conteúdo</GlowSurface>);

    const layers = container.querySelectorAll("[data-glow]");
    expect(layers).toHaveLength(2);
    layers.forEach((layer) => {
      expect(layer).toHaveAttribute("aria-hidden", "true");
    });
  });

  it("com movimento reduzido, some o efeito e mantém o conteúdo", () => {
    const { container } = render(reduced(<GlowSurface>conteúdo</GlowSurface>));

    expect(container.querySelector("[data-glow]")).toBeNull();
    expect(screen.getByText("conteúdo")).toBeInTheDocument();

    fireEvent.pointerMove(withRect(screen.getByText("conteúdo")), {
      clientX: 50,
      clientY: 30,
      pointerType: "mouse",
    });
    expect(screen.getByText("conteúdo").style.getPropertyValue("--mx")).toBe(
      "",
    );
  });
});

describe("TiltSurface", () => {
  it("inclina para o lado do ponteiro e volta ao sair", () => {
    render(<TiltSurface>conteúdo</TiltSurface>);
    const surface = withRect(screen.getByText("conteúdo"));

    fireEvent.pointerMove(surface, {
      clientX: 200,
      clientY: 0,
      pointerType: "mouse",
    });
    expect(surface.style.transform).toContain("rotateY(4.5deg)");
    expect(surface.style.transform).toContain("rotateX(4.5deg)");

    fireEvent.pointerLeave(surface);
    expect(surface.style.transform).toBe("");
  });

  it("respeita o ângulo máximo pedido", () => {
    render(<TiltSurface maxAngle={20}>conteúdo</TiltSurface>);
    const surface = withRect(screen.getByText("conteúdo"));

    fireEvent.pointerMove(surface, {
      clientX: 200,
      clientY: 50,
      pointerType: "mouse",
    });

    expect(surface.style.transform).toContain("rotateY(10deg)");
  });

  it("ignora toque", () => {
    render(<TiltSurface>conteúdo</TiltSurface>);
    const surface = withRect(screen.getByText("conteúdo"));

    fireEvent.pointerMove(surface, {
      clientX: 200,
      clientY: 0,
      pointerType: "touch",
    });

    expect(surface.style.transform).toBe("");
  });

  it("com movimento reduzido, nunca transforma", () => {
    render(reduced(<TiltSurface>conteúdo</TiltSurface>));
    const surface = withRect(screen.getByText("conteúdo"));

    fireEvent.pointerMove(surface, {
      clientX: 200,
      clientY: 0,
      pointerType: "mouse",
    });

    expect(surface.style.transform).toBe("");
  });
});

describe("Magnetic", () => {
  it("puxa o conteúdo na direção do ponteiro e solta ao sair", () => {
    render(
      <Magnetic>
        <button type="button">botão</button>
      </Magnetic>,
    );
    const wrapper = buttonWrapper();

    fireEvent.pointerMove(wrapper, {
      clientX: 200,
      clientY: 100,
      pointerType: "mouse",
    });
    expect(wrapper.style.transform).toBe("translate(18px, 14px)");

    fireEvent.pointerLeave(wrapper);
    expect(wrapper.style.transform).toBe("");
  });

  it("com movimento reduzido, nunca transforma", () => {
    render(
      reduced(
        <Magnetic>
          <button type="button">botão</button>
        </Magnetic>,
      ),
    );
    const wrapper = buttonWrapper();

    fireEvent.pointerMove(wrapper, {
      clientX: 200,
      clientY: 100,
      pointerType: "mouse",
    });

    expect(wrapper.style.transform).toBe("");
  });
});

describe("ShineSweep", () => {
  it("renderiza o brilho como camada decorativa", () => {
    const { container } = render(
      <ShineSweep>
        <button type="button">botão</button>
      </ShineSweep>,
    );

    expect(container.querySelector("[data-shine]")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("com movimento reduzido, some o brilho e mantém o conteúdo", () => {
    const { container } = render(
      reduced(
        <ShineSweep>
          <button type="button">botão</button>
        </ShineSweep>,
      ),
    );

    expect(container.querySelector("[data-shine]")).toBeNull();
    expect(screen.getByRole("button")).toBeInTheDocument();
  });
});
