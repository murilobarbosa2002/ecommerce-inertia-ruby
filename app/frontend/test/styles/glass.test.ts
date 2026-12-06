import { describe, expect, it } from "vitest";

import {
  compositeOver,
  contrastRatio,
  readColorTokens,
} from "@/lib/color/contrast";
import applicationCss from "@/entrypoints/application.css?raw";
import glassCss from "@/styles/glass.css?raw";
import tokensCss from "@/styles/tokens.css?raw";

// Vidro muda a cor real atrás do texto: o contraste precisa ser medido sobre a
// cor composta (superfície translúcida sobre o fundo), não só sobre o token
// (DESIGN.md, seções 3 e 6). Enquanto a cena 3D não existe, os piores casos do
// fundo vêm da paleta do protótipo: o ponto mais claro da cena no escuro
// (realce violeta) e o mais escuro no claro (faceta iridescente), sem a mistura
// de 50% a 62% com o fundo, que só os suaviza.
const WORST_CASE_BACKDROP = { dark: "#6b63b8", light: "#9c98b8" } as const;

// Pior caso medido na cena real (prism.frag.glsl): o pixel mais claro no escuro
// e o mais escuro no claro, em 56 instantes entre 10s e 400s, com a mistura de
// 50% (escuro) e 62% (claro) do token --scene-intensity. Mais favoráveis que os
// valores provisórios acima, que seguem valendo como margem. Se o shader ou a
// intensidade mudarem, medir de novo (readPixels num canvas com
// preserveDrawingBuffer, rodando o programa por instantes e guardando o pixel de
// maior ou menor luminância).
const MEASURED_SCENE_BACKDROP = { dark: "#77758c", light: "#d1d1d7" } as const;

function glassOpacity(selector: string): number {
  const block = new RegExp(
    `(?:^|\\n)${selector.replace(".", "\\.")}\\s*\\{([^}]*)\\}`,
  ).exec(tokensCss);
  const match = /--glass-opacity:\s*([\d.]+)/.exec(block?.[1] ?? "");
  if (!match) throw new Error(`--glass-opacity ausente em "${selector}"`);
  return Number(match[1]);
}

const sources = import.meta.glob<string>(
  ["../../**/*.{ts,tsx}", "!../../test/**", "!../../routes.*"],
  { query: "?raw", import: "default", eager: true },
);

describe("opacidade do vidro", () => {
  it("é 72% no claro e 68% no escuro", () => {
    expect(glassOpacity(":root")).toBe(0.72);
    expect(glassOpacity(".dark")).toBe(0.68);
  });
});

describe.each([
  [":root", "light"],
  [".dark", "dark"],
] as const)(
  "contraste do texto sobre o vidro no tema %s",
  (selector, theme) => {
    const tokens = readColorTokens(tokensCss, selector);
    const composite = compositeOver(
      tokens.surface,
      glassOpacity(selector),
      WORST_CASE_BACKDROP[theme],
    );

    it.each(["fg", "fg-muted", "fg-subtle"])(
      "%s passa de 4,5:1 sobre o pior caso do fundo",
      (token) => {
        expect(contrastRatio(tokens[token], composite)).toBeGreaterThanOrEqual(
          4.5,
        );
      },
    );

    it.each(["fg", "fg-muted", "fg-subtle"])(
      "%s passa de 4,5:1 sobre o pior caso medido na cena real",
      (token) => {
        const measured = compositeOver(
          tokens.surface,
          glassOpacity(selector),
          MEASURED_SCENE_BACKDROP[theme],
        );

        expect(contrastRatio(tokens[token], measured)).toBeGreaterThanOrEqual(
          4.5,
        );
      },
    );

    it("o texto sobre a cor sólida de fallback também passa de 4,5:1", () => {
      for (const token of ["fg", "fg-muted", "fg-subtle"]) {
        expect(
          contrastRatio(tokens[token], tokens.surface),
        ).toBeGreaterThanOrEqual(4.5);
      }
    });
  },
);

describe("regra glass-surface", () => {
  it("começa pela cor sólida e só vira vidro onde há backdrop-filter", () => {
    const solid = glassCss.indexOf("background-color: var(--surface);");
    const supports = glassCss.indexOf("@supports (backdrop-filter");

    expect(solid).toBeGreaterThan(-1);
    expect(supports).toBeGreaterThan(solid);
    expect(glassCss).toContain("backdrop-filter: blur(18px) saturate(150%)");
    expect(glassCss).toContain(
      "-webkit-backdrop-filter: blur(18px) saturate(150%)",
    );
  });

  it("usa a opacidade do token, sem número solto", () => {
    expect(glassCss).toContain("var(--glass-opacity)");
  });

  it("é carregada pelo CSS da aplicação", () => {
    expect(applicationCss).toContain("../styles/glass.css");
  });
});

describe("onde o vidro é aplicado", () => {
  const ALLOWED = [
    "components/admin/save-bar/SaveBar.tsx",
    "components/admin/sidebar/Sidebar.variants.ts",
    "components/shared/card/Card.variants.ts",
    "components/shared/data-table/DataTable.variants.ts",
    "components/shared/confirm-dialog/ConfirmDialog.variants.ts",
    "components/shared/popover/Popover.variants.ts",
    "components/shared/dialog/Dialog.variants.ts",
    "components/shared/drawer/Drawer.variants.ts",
    "components/shared/dropdown-menu/dropdown-menu-content/DropdownMenuContent.variants.ts",
    "components/shared/select/Select.variants.ts",
    "components/admin/auth-layout/AuthLayout.variants.ts",
    "components/admin/error-page/ErrorPage.variants.ts",
  ];

  it("só nos contêineres principais, nunca em item de lista (custo de desempenho)", () => {
    const users = Object.entries(sources)
      .filter(([, source]) => source.includes("glass-surface"))
      .map(([path]) => path.replace("../../", ""));

    expect(users.sort()).toEqual([...ALLOWED].sort());
  });
});

describe("elevação (sombra dos cartões e popovers)", () => {
  it("--shadow-card e --shadow-popover não ficam em @theme, que embute o valor do claro", () => {
    const theme = tokensCss.slice(
      tokensCss.indexOf("@theme {"),
      tokensCss.indexOf("\n}\n", tokensCss.indexOf("@theme {")),
    );

    expect(theme).not.toContain("--shadow-card");
    expect(theme).not.toContain("--shadow-popover");
  });

  it.each(["--shadow-card", "--shadow-popover"])(
    "%s tem um valor no claro e outro no escuro",
    (token) => {
      const light = new RegExp(`:root \\{[^]*?${token}:\\s*([^;]+);`).exec(
        tokensCss,
      );
      const dark = new RegExp(`\\.dark \\{[^]*?${token}:\\s*([^;]+);`).exec(
        tokensCss,
      );

      expect(light?.[1]).toBeTruthy();
      expect(dark?.[1]).toBeTruthy();
      expect(light?.[1]).not.toBe(dark?.[1]);
    },
  );

  it.each(["shadow-card", "shadow-popover"])(
    "o utilitário %s lê a variável, que o .dark sobrescreve",
    (name) => {
      expect(glassCss).toMatch(
        new RegExp(`@utility ${name} \\{\\s*box-shadow: var\\(--${name}\\);`),
      );
    },
  );
});
