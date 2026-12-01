import { describe, expect, it } from "vitest";

const sources = import.meta.glob<string>("/pages/**/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});

const entries = Object.entries(sources).filter(
  ([path]) =>
    !path.includes("/components/") &&
    !path.includes("/entries/") &&
    !/\.(types|test)\./.test(path),
);

describe("páginas do painel usam o layout persistente do Inertia", () => {
  it("nenhuma página renderiza o <PanelLayout> por conta própria", () => {
    const offenders = entries
      .filter(([, source]) => source.includes("<PanelLayout"))
      .map(([path]) => path);

    expect(offenders).toEqual([]);
  });

  it("toda página com PageHeader declara .layout = withPanelLayout(...)", () => {
    const missing = entries
      .filter(
        ([, source]) =>
          source.includes("<PageHeader") &&
          !source.includes(".layout = withPanelLayout("),
      )
      .map(([path]) => path);

    expect(missing).toEqual([]);
  });

  it("encontra as páginas do painel (a checagem não é vazia)", () => {
    const withLayout = entries.filter(([, source]) =>
      source.includes(".layout = withPanelLayout("),
    );

    expect(withLayout.length).toBeGreaterThanOrEqual(13);
  });
});
