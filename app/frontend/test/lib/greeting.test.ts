import { describe, expect, it } from "vitest";

import { formatLongDate, greetingPeriod } from "@/lib/greeting";

describe("greetingPeriod", () => {
  it.each([
    [4, "evening"],
    [5, "morning"],
    [11, "morning"],
    [12, "afternoon"],
    [17, "afternoon"],
    [18, "evening"],
    [23, "evening"],
    [0, "evening"],
  ])("às %ih é %s", (hour, expected) => {
    expect(greetingPeriod(new Date(2026, 10, 30, hour, 30))).toBe(expected);
  });
});

describe("formatLongDate", () => {
  it("escreve o dia da semana, o dia e o mês por extenso em pt-BR", () => {
    expect(formatLongDate(new Date(2026, 10, 30))).toBe(
      "segunda-feira, 30 de novembro",
    );
  });
});
