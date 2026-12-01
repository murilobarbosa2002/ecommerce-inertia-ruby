import { describe, expect, it } from "vitest";

import { formatVersion } from "@/lib/formatVersion";

describe("formatVersion", () => {
  it("mostra só maior.menor quando o patch é zero", () => {
    expect(formatVersion("0.10.0")).toBe("0.10");
  });

  it("mantém o patch quando ele não é zero", () => {
    expect(formatVersion("1.2.3")).toBe("1.2.3");
  });

  it("separa o pré-lançamento por espaço", () => {
    expect(formatVersion("0.10.0-preview")).toBe("0.10 preview");
    expect(formatVersion("0.11.0-preview")).toBe("0.11 preview");
    expect(formatVersion("1.2.3-beta")).toBe("1.2.3 beta");
  });
});
