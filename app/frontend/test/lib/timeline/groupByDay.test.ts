import { describe, expect, it } from "vitest";

import { dayKey, groupByDay, relateToToday } from "@/lib/timeline/groupByDay";

const at = (iso: string) => ({ at: iso });
const getIso = (item: { at: string }) => item.at;

describe("dayKey", () => {
  it("usa o dia local no formato AAAA-MM-DD", () => {
    expect(dayKey(new Date(2026, 10, 5, 23, 59))).toBe("2026-11-05");
    expect(dayKey(new Date(2026, 0, 1, 0, 0))).toBe("2026-01-01");
  });
});

describe("groupByDay", () => {
  it("agrupa por dia local, na ordem em que cada dia aparece", () => {
    const groups = groupByDay(
      [
        at(new Date(2026, 10, 30, 20, 0).toISOString()),
        at(new Date(2026, 10, 30, 8, 0).toISOString()),
        at(new Date(2026, 10, 29, 22, 0).toISOString()),
      ],
      getIso,
    );

    expect(groups.map((group) => group.key)).toEqual([
      "2026-11-30",
      "2026-11-29",
    ]);
    expect(groups.map((group) => group.items.length)).toEqual([2, 1]);
  });

  it("junta itens de um mesmo dia mesmo se chegarem intercalados", () => {
    const groups = groupByDay(
      [
        at(new Date(2026, 10, 30, 20, 0).toISOString()),
        at(new Date(2026, 10, 29, 20, 0).toISOString()),
        at(new Date(2026, 10, 30, 8, 0).toISOString()),
      ],
      getIso,
    );

    expect(groups).toHaveLength(2);
    expect(groups[0].items).toHaveLength(2);
  });

  it("lista vazia não gera grupos", () => {
    expect(groupByDay([], getIso)).toEqual([]);
  });
});

describe("relateToToday", () => {
  const now = new Date(2026, 10, 30, 15, 0);

  it("reconhece hoje, ontem e outro dia", () => {
    expect(relateToToday(new Date(2026, 10, 30, 1, 0), now)).toBe("today");
    expect(relateToToday(new Date(2026, 10, 29, 23, 0), now)).toBe("yesterday");
    expect(relateToToday(new Date(2026, 10, 27, 12, 0), now)).toBe("other");
  });

  it("ontem vale na virada do mês", () => {
    expect(
      relateToToday(new Date(2026, 9, 31, 12, 0), new Date(2026, 10, 1, 9, 0)),
    ).toBe("yesterday");
  });
});
