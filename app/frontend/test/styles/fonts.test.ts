import geistMonoCss from "@fontsource-variable/geist-mono/index.css?raw";
import geistCss from "@fontsource-variable/geist/index.css?raw";
import { describe, expect, it } from "vitest";

import applicationCss from "@/entrypoints/application.css?raw";

const themeVariable = (name: string): string => {
  const match = new RegExp(`--${name}:\\s*([^;]+);`).exec(applicationCss);
  if (!match) throw new Error(`--${name} não encontrada em application.css`);
  return match[1].replace(/\s+/g, " ").trim();
};

describe("fontes do painel (docs/adr/0046)", () => {
  it("importa Geist e Geist Mono hospedadas pelo projeto e não a Inter", () => {
    expect(applicationCss).toContain('@import "@fontsource-variable/geist";');
    expect(applicationCss).toContain(
      '@import "@fontsource-variable/geist-mono";',
    );
    expect(applicationCss).not.toContain("fontsource-variable/inter");
  });

  it("os pacotes importados estão instalados e nada vem de CDN", () => {
    expect(geistCss.length).toBeGreaterThan(0);
    expect(geistMonoCss.length).toBeGreaterThan(0);
    expect(applicationCss).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
  });

  it("font-sans começa pela Geist e termina num fallback genérico", () => {
    const stack = themeVariable("font-sans");
    expect(stack.startsWith('"Geist Variable",')).toBe(true);
    expect(stack.endsWith("sans-serif")).toBe(true);
  });

  it("font-mono começa pela Geist Mono e termina num fallback genérico", () => {
    const stack = themeVariable("font-mono");
    expect(stack.startsWith('"Geist Mono Variable",')).toBe(true);
    expect(stack.endsWith("monospace")).toBe(true);
  });

  it("os nomes de família batem com o que os pacotes declaram", () => {
    expect(geistCss).toContain("font-family: 'Geist Variable'");
    expect(geistMonoCss).toContain("font-family: 'Geist Mono Variable'");
  });
});
