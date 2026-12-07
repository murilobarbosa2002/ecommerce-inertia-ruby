import { describe, expect, it } from "vitest";

import { presetRange } from "@/lib/activity/periodPreset";

const now = new Date(2026, 11, 6, 15, 30);

describe("presetRange", () => {
  it("hoje é o dia de agora", () => {
    expect(presetRange("today", now)).toEqual({
      from: "2026-12-06",
      to: "2026-12-06",
    });
  });

  it("ontem é o dia anterior, inclusive na virada do mês", () => {
    expect(presetRange("yesterday", now)).toEqual({
      from: "2026-12-05",
      to: "2026-12-05",
    });
    expect(presetRange("yesterday", new Date(2026, 11, 1))).toEqual({
      from: "2026-11-30",
      to: "2026-11-30",
    });
  });

  it("1 semana são os últimos 7 dias, contando hoje", () => {
    expect(presetRange("week", now)).toEqual({
      from: "2026-11-30",
      to: "2026-12-06",
    });
  });

  it("1 mês volta um mês no calendário até hoje, inclusive em mês mais curto", () => {
    expect(presetRange("month", now)).toEqual({
      from: "2026-11-06",
      to: "2026-12-06",
    });
    expect(presetRange("month", new Date(2026, 2, 31))).toEqual({
      from: "2026-02-28",
      to: "2026-03-31",
    });
  });
});
