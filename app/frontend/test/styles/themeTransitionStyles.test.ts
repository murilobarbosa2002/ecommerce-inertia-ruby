import { describe, expect, it } from "vitest";

import applicationCss from "@/entrypoints/application.css?raw";
import themeTransitionCss from "@/styles/theme-transition.css?raw";

const sources = import.meta.glob<string>(
  ["../../**/*.{ts,tsx,css}", "!../../test/**", "!../../routes.*"],
  { query: "?raw", import: "default", eager: true },
);

describe("regras da troca de tema", () => {
  it("desliga o fundido padrão do tema novo para o círculo aparecer inteiro", () => {
    expect(themeTransitionCss).toMatch(
      /::view-transition-old\(root\),\s*::view-transition-new\(root\)\s*\{[^}]*animation: none/,
    );
  });

  it("esconde o instantâneo antigo do anel e deixa só o novo", () => {
    expect(themeTransitionCss).toMatch(
      /::view-transition-old\(theme-ring\)\s*\{\s*display: none/,
    );
  });

  it("é carregada pelo CSS da aplicação", () => {
    expect(applicationCss).toContain("../styles/theme-transition.css");
  });

  it("nenhum outro arquivo declara regras ::view-transition-*", () => {
    const offenders = Object.entries(sources)
      .filter(([path]) => !path.endsWith("styles/theme-transition.css"))
      .filter(([, source]) => /(?:^|\n)\s*::view-transition-/.test(source))
      .map(([path]) => path);

    expect(offenders).toEqual([]);
  });
});
