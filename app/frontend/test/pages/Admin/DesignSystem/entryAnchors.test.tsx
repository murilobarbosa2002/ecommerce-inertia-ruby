import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import entryAnchor from "@/pages/Admin/DesignSystem/entryAnchor";
import { designSystemEntries } from "@/pages/Admin/DesignSystem/registry";
import DesignSystemShow from "@/pages/Admin/DesignSystem/Show";

vi.mock("@inertiajs/react", () => ({
  Head: () => null,
  Link: "a",
  router: { reload: vi.fn(), on: vi.fn(() => vi.fn()) },
  usePage: () => ({
    props: {
      current_admin_permissions: [],
      current_admin_two_factor_enabled: true,
    },
    component: "test",
  }),
}));

const GALLERY_LOAD_TIMEOUT = 20000;

// O id de uma entrada já colidiu com #boot-screen (a tela de carregamento
// inicial, position: fixed): a galeria inteira ficou coberta e desfocada.
describe("ids das entradas da galeria", () => {
  it("o âncora ganha o prefixo gallery-", () => {
    expect(entryAnchor("boot-screen")).toBe("gallery-boot-screen");
  });

  it(
    "nenhuma seção da galeria usa um id solto que possa colidir com o app",
    async () => {
      render(<DesignSystemShow />);

      await screen.findAllByRole(
        "heading",
        { level: 3 },
        { timeout: GALLERY_LOAD_TIMEOUT },
      );

      expect(document.getElementById("boot-screen")).toBeNull();
      for (const entry of designSystemEntries) {
        expect(document.getElementById(entry.id)).toBeNull();
        expect(document.getElementById(entryAnchor(entry.id))).not.toBeNull();
      }
    },
    GALLERY_LOAD_TIMEOUT,
  );
});
