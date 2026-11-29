import { render, screen } from "@testing-library/react";
import { MotionConfigContext } from "motion/react";
import { useContext } from "react";
import { describe, expect, it } from "vitest";

import MotionProvider from "@/components/motion/MotionProvider";

function ReducedMotionPolicy() {
  const { reducedMotion } = useContext(MotionConfigContext);
  return <span data-testid="policy">{reducedMotion}</span>;
}

describe("MotionProvider", () => {
  it("aplica a política de respeitar prefers-reduced-motion do sistema", () => {
    render(
      <MotionProvider>
        <ReducedMotionPolicy />
      </MotionProvider>,
    );

    expect(screen.getByTestId("policy")).toHaveTextContent("user");
  });

  it("sem o provider, o Motion não respeita a preferência por padrão", () => {
    render(<ReducedMotionPolicy />);

    expect(screen.getByTestId("policy")).toHaveTextContent("never");
  });

  it("renderiza os filhos", () => {
    render(
      <MotionProvider>
        <p>conteúdo</p>
      </MotionProvider>,
    );

    expect(screen.getByText("conteúdo")).toBeInTheDocument();
  });
});
