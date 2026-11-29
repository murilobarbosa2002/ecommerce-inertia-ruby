import { render, screen } from "@testing-library/react";
import { StrictMode, useRef } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { usePageMock } = vi.hoisted(() => ({
  usePageMock: vi.fn(() => ({ component: "Admin/Dashboard/Show" })),
}));

vi.mock("@inertiajs/react", () => ({ usePage: () => usePageMock() }));

type Hook = typeof import("@/hooks/useFocusOnPageChange").default;

// O layout real remonta a cada troca de página (cada página renderiza o
// próprio PanelLayout), então cada "página" aqui é uma montagem nova do
// Layout — e o módulo do hook é recarregado a cada teste pra zerar o último
// componente visto.
let useFocusOnPageChange: Hook;

function Layout() {
  const mainRef = useRef<HTMLElement>(null);
  useFocusOnPageChange(mainRef);

  return (
    <>
      <input aria-label="busca" />
      <main ref={mainRef} tabIndex={-1} />
    </>
  );
}

function showPage(component: string) {
  usePageMock.mockReturnValue({ component });
}

beforeEach(async () => {
  vi.resetModules();
  ({ default: useFocusOnPageChange } =
    await import("@/hooks/useFocusOnPageChange"));
  showPage("Admin/Dashboard/Show");
});

describe("useFocusOnPageChange", () => {
  it("não move o foco no carregamento inicial", () => {
    render(<Layout />);

    expect(screen.getByRole("main")).not.toHaveFocus();
  });

  it("leva o foco ao conteúdo quando o layout remonta numa página nova", () => {
    const { unmount } = render(<Layout />);
    unmount();

    showPage("Admin/Admins/Index");
    render(<Layout />);

    expect(screen.getByRole("main")).toHaveFocus();
  });

  it("não move o foco numa visita à mesma página (busca, filtro, paginação)", () => {
    const { rerender } = render(<Layout />);
    const search = screen.getByRole("textbox", { name: "busca" });
    search.focus();

    rerender(<Layout />);

    expect(search).toHaveFocus();
  });

  it("não move o foco na montagem dupla do StrictMode", () => {
    render(
      <StrictMode>
        <Layout />
      </StrictMode>,
    );

    expect(screen.getByRole("main")).not.toHaveFocus();
  });
});
