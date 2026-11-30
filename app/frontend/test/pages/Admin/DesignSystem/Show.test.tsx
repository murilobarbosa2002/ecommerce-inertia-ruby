import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { designSystemEntries } from "@/pages/Admin/DesignSystem/registry";
import DesignSystemShow from "@/pages/Admin/DesignSystem/Show";

vi.mock("@inertiajs/react", () => ({
  Head: () => null,
  Link: "a",
  router: { reload: vi.fn() },
  usePage: () => ({
    props: {
      current_admin_permissions: [],
      current_admin_two_factor_enabled: true,
    },
    component: "test",
  }),
}));

// O primeiro import da galeria transforma as 17 entradas; sob a suíte inteira
// isso passa do limite padrão de 5s do Vitest.
const GALLERY_LOAD_TIMEOUT = 20000;

describe("Admin/DesignSystem/Show", () => {
  it(
    "mostra uma entrada na galeria para cada item do registro",
    async () => {
      render(<DesignSystemShow />);

      const headings = await screen.findAllByRole(
        "heading",
        { level: 3 },
        { timeout: GALLERY_LOAD_TIMEOUT },
      );

      expect(headings).toHaveLength(designSystemEntries.length);
    },
    GALLERY_LOAD_TIMEOUT,
  );

  it(
    "alterna a opção de reduzir movimento",
    async () => {
      const user = userEvent.setup();
      render(<DesignSystemShow />);

      const checkbox = await screen.findByRole(
        "checkbox",
        { name: /simular movimento reduzido/i },
        { timeout: GALLERY_LOAD_TIMEOUT },
      );
      await user.click(checkbox);

      expect(checkbox).toBeChecked();
    },
    GALLERY_LOAD_TIMEOUT,
  );
});
