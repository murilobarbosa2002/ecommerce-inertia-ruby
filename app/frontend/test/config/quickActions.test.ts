import { describe, expect, it } from "vitest";

import quickActions from "@/config/quickActions";
import { admin_roles_path } from "@/routes";

describe("quickActions", () => {
  it("o atalho de novo papel abre o editor vazio na lista de papéis", () => {
    const action = quickActions.find((item) => item.key === "new_role");

    expect(action?.href()).toBe(admin_roles_path({ roles_open: "new" }));
  });
});
