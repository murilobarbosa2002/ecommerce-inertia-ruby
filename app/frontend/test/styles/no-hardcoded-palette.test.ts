import { describe, expect, it } from "vitest";

// Cor de interface vem dos tokens semânticos de styles/tokens.css
// (docs/adr/0031), que trocam sozinhos entre tema claro e escuro. A paleta
// fixa do Tailwind usada antes dos tokens (gray-*, indigo-*) já voltou a
// aparecer depois de migrações anteriores; este teste impede que reapareça.
const sources = import.meta.glob<string>(
  ["../../**/*.{ts,tsx}", "!../../test/**", "!../../routes.*"],
  { query: "?raw", import: "default", eager: true },
);

const HARDCODED_PALETTE = /\b[a-z-]+-(?:gray|indigo)-\d{2,3}\b/g;

describe("paleta de cores", () => {
  it("encontra os arquivos do frontend", () => {
    expect(Object.keys(sources).length).toBeGreaterThan(100);
  });

  it("nenhum arquivo do frontend usa a paleta fixa gray/indigo do Tailwind", () => {
    const offenders = Object.entries(sources).flatMap(([path, source]) =>
      (source.match(HARDCODED_PALETTE) ?? []).map(
        (className) => `${path}: ${className}`,
      ),
    );

    expect(offenders).toEqual([]);
  });
});
