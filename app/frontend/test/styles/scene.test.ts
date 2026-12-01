import { describe, expect, it } from "vitest";

import {
  compositeOver,
  contrastRatio,
  readColorTokens,
} from "@/lib/color/contrast";
import sceneCss from "@/styles/scene.css?raw";
import tokensCss from "@/styles/tokens.css?raw";

const SCENE_TOKENS = [
  "--scene-blob-1",
  "--scene-blob-2",
  "--scene-blob-3",
  "--scene-ray-1",
  "--scene-ray-2",
  "--scene-grain-opacity",
  "--scene-grain-blend",
  "--scene-vignette",
];

function block(css: string, selector: string): string {
  const start = css.indexOf(`\n${selector} {`);
  if (start === -1) throw new Error(`"${selector}" não encontrado`);
  return css.slice(start, css.indexOf("\n}\n", start));
}

function sceneColor(
  selector: string,
  token: string,
): [number, number, number, number] {
  const match = new RegExp(
    `${token}:\\s*rgb\\((\\d+) (\\d+) (\\d+) / ([\\d.]+)\\)`,
  ).exec(block(tokensCss, selector));
  if (!match) throw new Error(`${token} ausente em "${selector}"`);
  return [
    Number(match[1]),
    Number(match[2]),
    Number(match[3]),
    Number(match[4]),
  ];
}

const hex = (r: number, g: number, b: number) =>
  `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

function over(
  base: string,
  [r, g, b, a]: [number, number, number, number],
): string {
  return compositeOver(hex(r, g, b), a, base);
}

describe("tokens do fundo do painel", () => {
  it.each([":root", ".dark"])(
    "%s define todos os tokens --scene-*",
    (selector) => {
      const body = block(tokensCss, selector);

      for (const token of SCENE_TOKENS) {
        expect(body).toContain(`${token}:`);
      }
    },
  );
});

describe("movimento reduzido no fundo", () => {
  it("as massas de cor e os feixes ficam parados pela preferência do sistema", () => {
    expect(sceneCss).toMatch(
      /prefers-reduced-motion: reduce\)\s*\{[^}]*\.scene-blob-1[^}]*\.scene-rays[^}]*animation: none/s,
    );
  });

  it("e pela simulação da galeria (data-scene-static)", () => {
    expect(sceneCss).toMatch(/\[data-scene-static\] \.scene-blob-1/);
  });

  it("as massas de cor não usam filter: blur (custo de rasterização na troca de tema)", () => {
    expect(block(sceneCss, "@utility scene-blob")).not.toContain("blur");
  });
});

describe.each([
  [":root", "light"],
  [".dark", "dark"],
] as const)(
  "contraste do texto sobre o vidro no pior caso real da cena (%s)",
  (selector, theme) => {
    const tokens = readColorTokens(tokensCss, selector);
    const opacity = Number(
      /--glass-opacity:\s*([\d.]+)/.exec(block(tokensCss, selector))?.[1],
    );
    let backdrop = tokens.canvas;
    for (const token of [
      "--scene-blob-1",
      "--scene-blob-2",
      "--scene-blob-3",
      "--scene-ray-1",
      "--scene-ray-2",
    ]) {
      backdrop = over(backdrop, sceneColor(selector, token));
    }
    const glass = compositeOver(tokens.surface, opacity, backdrop);

    it.each(["fg", "fg-muted", "fg-subtle"])(
      `%s passa de 4,5:1 com todas as camadas da cena empilhadas (${theme})`,
      (token) => {
        expect(contrastRatio(tokens[token], glass)).toBeGreaterThanOrEqual(4.5);
      },
    );
  },
);
