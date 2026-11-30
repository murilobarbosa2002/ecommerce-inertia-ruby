import { describe, expect, it } from "vitest";

// Componentes e páginas de apresentação não levam comentário (frontend-
// conventions.md): a explicação de uma decisão vai para docs/contributing, docs/bugs
// ou um ADR. Exceções deliberadas: components/motion/*.tsx e as diretivas do
// ESLint (que não explicam nada, só configuram a regra).
const sources = import.meta.glob<string>(
  [
    "../../components/**/*.tsx",
    "../../pages/**/*.tsx",
    "!../../components/motion/**",
  ],
  { query: "?raw", import: "default", eager: true },
);

const COMMENT_LINE = /^\s*(?:\/\/|\/\*|\{\/\*)/;
const ESLINT_DIRECTIVE = /^\s*\/\/\s*eslint-(?:disable|enable)/;

describe("comentários em componentes e páginas", () => {
  it("encontra os arquivos de componente e de página", () => {
    expect(Object.keys(sources).length).toBeGreaterThan(100);
  });

  it("nenhum componente ou página de apresentação tem comentário", () => {
    const offenders = Object.entries(sources).flatMap(([path, source]) =>
      source
        .split("\n")
        .map((line, index) => ({ line, number: index + 1 }))
        .filter(
          ({ line }) => COMMENT_LINE.test(line) && !ESLINT_DIRECTIVE.test(line),
        )
        .map(({ number }) => `${path}:${String(number)}`),
    );

    expect(offenders).toEqual([]);
  });
});
