import { describe, expect, it } from "vitest";

import {
  designSystemEntries,
  designSystemGroups,
} from "@/pages/Admin/DesignSystem/registry";

describe("registro da galeria do design system", () => {
  it("usa ids únicos nas entradas", () => {
    const ids = designSystemEntries.map((entry) => entry.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("coloca toda entrada num grupo declarado", () => {
    for (const entry of designSystemEntries) {
      expect(designSystemGroups).toContain(entry.group);
    }
  });
});
