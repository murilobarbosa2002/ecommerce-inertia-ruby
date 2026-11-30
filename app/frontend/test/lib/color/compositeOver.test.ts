import { describe, expect, it } from "vitest";

import { compositeOver } from "@/lib/color/contrast";

describe("compositeOver", () => {
  it("opacidade total devolve a cor da frente", () => {
    expect(compositeOver("#0e0f11", 1, "#ffffff")).toBe("#0e0f11");
  });

  it("opacidade zero devolve a cor de trás", () => {
    expect(compositeOver("#0e0f11", 0, "#ffffff")).toBe("#ffffff");
  });

  it("mistura canal a canal", () => {
    expect(compositeOver("#000000", 0.5, "#ffffff")).toBe("#808080");
  });

  it("arredonda para o inteiro mais próximo e mantém dois dígitos", () => {
    expect(compositeOver("#0e0f11", 0.68, "#6b63b8")).toBe("#2c2a46");
    expect(compositeOver("#000000", 1, "#000000")).toBe("#000000");
  });
});
