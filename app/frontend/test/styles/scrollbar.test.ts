import { describe, expect, it } from "vitest";

import { contrastRatio, readColorTokens } from "@/lib/color/contrast";
import applicationCss from "@/entrypoints/application.css?raw";
import scrollbarCss from "@/styles/scrollbar.css?raw";
import tokensCss from "@/styles/tokens.css?raw";

// Chrome 121+ ignora `::-webkit-scrollbar` quando o elemento declara
// `scrollbar-width` ou `scrollbar-color` (DESIGN.md, seção 11). As duas formas
// precisam ficar em ramos de @supports excludentes.
const FALLBACK_MARKER = "@supports not selector(::-webkit-scrollbar)";

const sources = import.meta.glob<string>(
  ["../../**/*.{ts,tsx,css}", "!../../test/**", "!../../routes.*"],
  { query: "?raw", import: "default", eager: true },
);

function themeBlock(selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const block = new RegExp(`(?:^|\\n)${escaped}\\s*\\{([^}]*)\\}`).exec(
    tokensCss,
  );
  if (!block) throw new Error(`Bloco "${selector}" não encontrado`);
  return block[1];
}

function blendedThumb(selector: string, canvas: string): string {
  const match =
    /--scrollbar-thumb:\s*rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)/.exec(
      themeBlock(selector),
    );
  if (!match) throw new Error(`--scrollbar-thumb ausente em "${selector}"`);
  const alpha = Number(match[4]);
  const background = [1, 3, 5].map((start) =>
    parseInt(canvas.slice(start, start + 2), 16),
  );
  const channels = [match[1], match[2], match[3]].map((value, index) =>
    Math.round(Number(value) * alpha + background[index] * (1 - alpha)),
  );
  return `#${channels.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

describe("barra de rolagem global", () => {
  const [webkitBranch, fallbackBranch] = scrollbarCss.split(FALLBACK_MARKER);

  it("separa o estilo do WebKit do estilo padrão em ramos de @supports", () => {
    expect(scrollbarCss).toContain("@supports selector(::-webkit-scrollbar)");
    expect(fallbackBranch).toBeDefined();
  });

  it("não mistura scrollbar-width/scrollbar-color com ::-webkit-scrollbar", () => {
    expect(webkitBranch).toContain("::-webkit-scrollbar-thumb");
    expect(webkitBranch).not.toMatch(/scrollbar-(?:width|color)\s*:/);
    expect(fallbackBranch).toMatch(/scrollbar-width\s*:\s*thin/);
    expect(fallbackBranch).toContain("scrollbar-color");
    expect(fallbackBranch).not.toContain("::-webkit-scrollbar");
  });

  it("é carregada pelo CSS da aplicação", () => {
    expect(applicationCss).toContain("../styles/scrollbar.css");
  });

  it("nenhum outro arquivo declara scrollbar-width, scrollbar-color ou ::-webkit-scrollbar", () => {
    const offenders = Object.entries(sources)
      .filter(([path]) => !path.endsWith("styles/scrollbar.css"))
      .filter(([, source]) =>
        /scrollbar-(?:width|color)\s*:|::-webkit-scrollbar|themed-scrollbar/.test(
          source,
        ),
      )
      .map(([path]) => path);

    expect(offenders).toEqual([]);
  });

  it.each([
    [":root", "claro"],
    [".dark", "escuro"],
  ])("o polegar tem contraste de interface (3:1) no tema %s", (selector) => {
    const canvas = readColorTokens(tokensCss, selector).canvas;

    expect(
      contrastRatio(blendedThumb(selector, canvas), canvas),
    ).toBeGreaterThanOrEqual(3);
  });
});
