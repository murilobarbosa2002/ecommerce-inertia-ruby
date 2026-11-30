import { describe, expect, it } from "vitest";

import { tokenizeOdometer } from "@/lib/motion/odometer";

describe("tokenizeOdometer", () => {
  it("transforma cada algarismo numa coluna", () => {
    expect(tokenizeOdometer("128")).toEqual([
      { kind: "digit", digit: 1 },
      { kind: "digit", digit: 2 },
      { kind: "digit", digit: 8 },
    ]);
  });

  it("mantém separador, sinal e porcentagem como caracteres fixos", () => {
    expect(tokenizeOdometer("+1,5%")).toEqual([
      { kind: "char", char: "+" },
      { kind: "digit", digit: 1 },
      { kind: "char", char: "," },
      { kind: "digit", digit: 5 },
      { kind: "char", char: "%" },
    ]);
  });

  it("texto vazio não gera colunas", () => {
    expect(tokenizeOdometer("")).toEqual([]);
  });
});
