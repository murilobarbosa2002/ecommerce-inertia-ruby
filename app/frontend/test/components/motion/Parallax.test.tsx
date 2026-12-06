import { act, render } from "@testing-library/react";
import { MotionConfig } from "motion/react";
import { describe, expect, it } from "vitest";

import Parallax from "@/components/motion/Parallax";

function move(x: number, y: number, pointerType = "mouse") {
  const event = new MouseEvent("pointermove", {
    clientX: x,
    clientY: y,
    bubbles: true,
  });
  Object.defineProperty(event, "pointerType", { value: pointerType });
  act(() => {
    window.dispatchEvent(event);
  });
}

function mount(wrapper?: (children: React.ReactNode) => React.ReactNode) {
  const tree = <Parallax>conteúdo</Parallax>;
  const { container } = render(<>{wrapper ? wrapper(tree) : tree}</>);
  const element = container.firstElementChild as HTMLElement;
  element.getBoundingClientRect = () =>
    ({ left: 100, top: 100, width: 200, height: 100 }) as DOMRect;

  return element;
}

describe("Parallax", () => {
  it("escreve a posição do ponteiro relativa ao centro nas variáveis --px e --py", () => {
    const element = mount();

    move(300, 200);
    expect(element.style.getPropertyValue("--px")).toBe("0.500");
    expect(element.style.getPropertyValue("--py")).toBe("0.500");

    move(100, 100);
    expect(element.style.getPropertyValue("--px")).toBe("-0.500");
    expect(element.style.getPropertyValue("--py")).toBe("-0.500");

    move(200, 150);
    expect(element.style.getPropertyValue("--px")).toBe("0.000");
  });

  it("ignora toque", () => {
    const element = mount();

    move(300, 200, "touch");

    expect(element.style.getPropertyValue("--px")).toBe("");
  });

  it("com movimento reduzido não segue o ponteiro", () => {
    const element = mount((tree) => (
      <MotionConfig reducedMotion="always">{tree}</MotionConfig>
    ));

    move(300, 200);

    expect(element.style.getPropertyValue("--px")).toBe("");
  });

  it("ao desmontar, para de ouvir o ponteiro", () => {
    const { container, unmount } = render(<Parallax>x</Parallax>);
    const element = container.firstElementChild as HTMLElement;
    element.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 100, height: 100 }) as DOMRect;

    unmount();
    move(50, 50);

    expect(element.style.getPropertyValue("--px")).toBe("");
  });

  it("renderiza o conteúdo recebido", () => {
    const element = mount();

    expect(element).toHaveTextContent("conteúdo");
  });
});
