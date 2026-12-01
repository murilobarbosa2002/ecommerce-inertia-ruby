import { render } from "@testing-library/react";
import { MotionConfig } from "motion/react";
import { describe, expect, it } from "vitest";

import SceneBackground from "@/components/admin/scene-background/SceneBackground";

const layer = (): HTMLElement => {
  const element = document.querySelector<HTMLElement>(
    "[data-scene-background]",
  );
  if (!element) throw new Error("camada do fundo não encontrada");
  return element;
};

describe("SceneBackground (fundo do painel em CSS)", () => {
  it("é uma camada fixa, decorativa e que não captura o ponteiro", () => {
    render(<SceneBackground />);

    expect(layer()).toHaveAttribute("aria-hidden", "true");
    expect(layer()).toHaveClass(
      "fixed",
      "inset-0",
      "z-0",
      "pointer-events-none",
    );
  });

  it("desenha as três massas de cor, os feixes, o filete, o grão e a vinheta", () => {
    render(<SceneBackground />);

    for (const name of [
      "scene-blob-1",
      "scene-blob-2",
      "scene-blob-3",
      "scene-rays",
      "scene-horizon",
      "scene-grain",
      "scene-vignette",
    ]) {
      expect(layer().querySelector(`.${name}`)).toBeInTheDocument();
    }
  });

  it("anima por padrão", () => {
    render(<SceneBackground />);

    expect(layer()).not.toHaveAttribute("data-scene-static");
  });

  it("com movimento reduzido, marca a camada como estática", () => {
    render(
      <MotionConfig reducedMotion="always">
        <SceneBackground />
      </MotionConfig>,
    );

    expect(layer()).toHaveAttribute("data-scene-static");
  });
});
