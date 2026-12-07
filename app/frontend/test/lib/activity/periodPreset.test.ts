import { describe, expect, it } from "vitest";

import { activePeriodPreset, periodRange } from "@/lib/activity/periodPreset";

const now = new Date(2026, 11, 6, 15, 30);
const noTimes = { fromTime: "", toTime: "" };

describe("periodRange", () => {
  it("hoje é o dia de agora", () => {
    expect(periodRange("today", now)).toEqual({
      from: "2026-12-06",
      to: "2026-12-06",
    });
  });

  it("ontem é o dia anterior, inclusive na virada do mês", () => {
    expect(periodRange("yesterday", now)).toEqual({
      from: "2026-12-05",
      to: "2026-12-05",
    });
    expect(periodRange("yesterday", new Date(2026, 11, 1))).toEqual({
      from: "2026-11-30",
      to: "2026-11-30",
    });
  });
});

describe("activePeriodPreset", () => {
  it("reconhece hoje e ontem", () => {
    expect(
      activePeriodPreset(
        { from: "2026-12-06", to: "2026-12-06", ...noTimes },
        now,
      ),
    ).toBe("today");
    expect(
      activePeriodPreset(
        { from: "2026-12-05", to: "2026-12-05", ...noTimes },
        now,
      ),
    ).toBe("yesterday");
  });

  it("não reconhece intervalo de vários dias, sem datas ou com hora escolhida", () => {
    expect(
      activePeriodPreset(
        { from: "2026-12-05", to: "2026-12-06", ...noTimes },
        now,
      ),
    ).toBeNull();
    expect(
      activePeriodPreset({ from: "", to: "", ...noTimes }, now),
    ).toBeNull();
    expect(
      activePeriodPreset(
        { from: "2026-12-06", to: "2026-12-06", fromTime: "08:00", toTime: "" },
        now,
      ),
    ).toBeNull();
  });
});
