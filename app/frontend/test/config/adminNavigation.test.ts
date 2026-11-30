import { describe, expect, it } from "vitest";

import adminNavigation from "@/config/adminNavigation";

describe("adminNavigation", () => {
  it("inclui a galeria do design system, sem exigir permissão", () => {
    const item = adminNavigation
      .flatMap((section) => section.items)
      .find((navItem) => navItem.key === "design-system");

    expect(item).toBeDefined();
    expect(item?.permission).toBeUndefined();
  });
});
