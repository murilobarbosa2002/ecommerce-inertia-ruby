import { describe, expect, it } from "vitest";

import { localTimestamp } from "@/lib/activity/localTimestamp";

describe("localTimestamp", () => {
  it("devolve o instante em UTC do horário digitado no relógio do navegador", () => {
    expect(localTimestamp("2026-12-06", "08:30", "00:00")).toBe(
      new Date(2026, 11, 6, 8, 30).toISOString(),
    );
  });

  it("usa o horário padrão quando a hora não foi escolhida", () => {
    expect(localTimestamp("2026-12-06", "", "23:59")).toBe(
      new Date(2026, 11, 6, 23, 59).toISOString(),
    );
  });

  it("termina em Z, para o servidor não reinterpretar no fuso dele", () => {
    expect(localTimestamp("2026-12-06", "", "00:00")).toMatch(/Z$/);
  });

  it("sem data ou com data inválida não filtra", () => {
    expect(localTimestamp("", "08:30", "00:00")).toBe("");
    expect(localTimestamp("não-é-data", "", "00:00")).toBe("");
  });
});
