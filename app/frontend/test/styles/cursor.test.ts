import { describe, expect, it } from "vitest";

import applicationCss from "@/entrypoints/application.css?raw";
import cursorCss from "@/styles/cursor.css?raw";

describe("cursor.css", () => {
  it("é importado pelo CSS da aplicação", () => {
    expect(applicationCss).toContain('@import "../styles/cursor.css"');
  });

  it("só esconde o cursor nativo quando o atributo de ativação está em <html>", () => {
    const rules = cursorCss.match(/[^{}]+\{[^}]*cursor:\s*none[^}]*\}/g) ?? [];

    expect(rules.length).toBeGreaterThan(0);
    for (const rule of rules) {
      expect(rule).toContain("html[data-custom-cursor]");
    }
  });

  it("devolve o cursor de texto sobre campos de texto e não sobre caixas de seleção", () => {
    const rule =
      /html\[data-custom-cursor\]\s*:is\(([^{]*)\)\s*\{[^}]*cursor:\s*text/.exec(
        cursorCss,
      );

    expect(rule).not.toBeNull();
    expect(rule?.[1]).toContain('input:not([type="checkbox"])');
    expect(rule?.[1]).toContain("textarea");
  });

  it("em forced-colors, volta o cursor nativo e esconde o desenho", () => {
    const start = cursorCss.indexOf("@media (forced-colors: active)");
    const block = cursorCss.slice(start);

    expect(start).toBeGreaterThan(-1);
    expect(block).toMatch(/cursor:\s*auto\s*!important/);
    expect(block).toMatch(/\[data-cursor-host\]\s*\{\s*display:\s*none/);
  });

  it("tem os quatro estados do desenho (clicável, pressionado, pressionado clicável, texto)", () => {
    expect(cursorCss).toContain(
      '[data-cursor-host][data-target="hot"] [data-cursor-ring]',
    );
    expect(cursorCss).toContain(
      "[data-cursor-host][data-down] [data-cursor-ring]",
    );
    expect(cursorCss).toContain(
      '[data-cursor-host][data-down][data-target="hot"] [data-cursor-ring]',
    );
    expect(cursorCss).toContain('[data-cursor-host][data-target="text"]');
  });

  it("zera as transições com movimento reduzido", () => {
    const start = cursorCss.indexOf("@media (prefers-reduced-motion: reduce)");

    expect(start).toBeGreaterThan(-1);
    expect(cursorCss.slice(start)).toMatch(/transition-duration:\s*0s/);
  });
});
