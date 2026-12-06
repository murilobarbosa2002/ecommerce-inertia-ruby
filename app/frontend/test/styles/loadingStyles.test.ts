import { describe, expect, it } from "vitest";

import applicationCss from "@/entrypoints/application.css?raw";
import bootCss from "@/styles/boot.css?raw";
import motionCss from "@/styles/motion.css?raw";

// Efeito de carregamento nunca some por inteiro com movimento reduzido: o
// spinner gira mais devagar (comunica espera), a varredura do skeleton e as
// animações decorativas da tela inicial param (DESIGN.md, seção 9).
function block(css: string, marker: string): string {
  const start = css.indexOf(marker);
  if (start === -1) throw new Error(`"${marker}" não encontrado`);
  const next = css.indexOf("\n@", start + marker.length);
  return css.slice(start, next === -1 ? undefined : next);
}

describe("estilos de carregamento", () => {
  it("o feixe do hero gira e fica parado com movimento reduzido", () => {
    const beam = block(motionCss, "@utility header-beam");

    expect(beam).toContain(
      "animation: beam-spin var(--beam-duration, 5s) linear infinite",
    );
    expect(beam).toMatch(
      /prefers-reduced-motion: reduce\)\s*\{\s*&::after\s*\{\s*animation: none/,
    );
  });

  it("o ponto verde pulsa e para com movimento reduzido", () => {
    const dot = block(motionCss, "@utility live-dot");

    expect(dot).toContain("animation: live-dot-ping 1.8s ease-out infinite");
    expect(dot).toMatch(
      /prefers-reduced-motion: reduce\)\s*\{\s*&::after\s*\{\s*display: none/,
    );
  });

  it("o spinner gira mais devagar com movimento reduzido, sem parar", () => {
    const spinner = block(motionCss, "@utility spinner-ring");

    expect(spinner).toContain("animation: spinner-rotate 0.8s linear infinite");
    expect(spinner).toMatch(
      /prefers-reduced-motion: reduce\)\s*\{\s*animation-duration: 2\.4s/,
    );
  });

  it("a varredura do skeleton some com movimento reduzido", () => {
    const sweep = block(motionCss, "@utility skeleton-sweep");

    expect(sweep).toContain("animation: skeleton-sweep 1.5s");
    expect(sweep).toMatch(
      /prefers-reduced-motion: reduce\)\s*\{\s*display: none/,
    );
  });

  it("a tela inicial para o pulso e a barra, e desacelera o anel", () => {
    const reduced = bootCss.slice(
      bootCss.indexOf("@media (prefers-reduced-motion: reduce)"),
    );

    expect(reduced).toContain("animation-duration: 2.4s");
    expect(reduced).toMatch(/\.boot-logo[\s\S]*animation: none/);
  });

  it("a tela inicial se libera sozinha se o JavaScript nunca montar", () => {
    expect(bootCss).toContain("animation: boot-failsafe 0.01s 20s forwards");
  });

  it("os dois arquivos entram no CSS da aplicação", () => {
    expect(applicationCss).toContain("../styles/motion.css");
    expect(applicationCss).toContain("../styles/boot.css");
  });
});
