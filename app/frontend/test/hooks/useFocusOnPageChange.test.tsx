import { render, screen } from "@testing-library/react";
import { type ReactNode, StrictMode, useRef } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { usePageMock } = vi.hoisted(() => ({
  usePageMock: vi.fn(() => ({ component: "Admin/Dashboard/Show" })),
}));

vi.mock("@inertiajs/react", () => ({ usePage: () => usePageMock() }));

type Hook = typeof import("@/hooks/useFocusOnPageChange").default;

// O layout real é persistente (Page.layout do Inertia): fica montado entre as
// páginas, então trocar de página aqui é re-renderizar o mesmo Layout com
// outro componente.
let useFocusOnPageChange: Hook;

function Layout({ children }: { children?: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  useFocusOnPageChange(mainRef);

  return (
    <>
      <input aria-label="busca" />
      <main ref={mainRef} tabIndex={-1}>
        {children}
      </main>
    </>
  );
}

function showPage(component: string) {
  usePageMock.mockReturnValue({ component });
}

beforeEach(async () => {
  ({ default: useFocusOnPageChange } =
    await import("@/hooks/useFocusOnPageChange"));
  showPage("Admin/Dashboard/Show");
});

describe("useFocusOnPageChange", () => {
  it("não move o foco no carregamento inicial", () => {
    render(<Layout />);

    expect(screen.getByRole("main")).not.toHaveFocus();
  });

  it("leva o foco ao conteúdo quando o componente de página muda", () => {
    const { rerender } = render(<Layout />);

    showPage("Admin/Admins/Index");
    rerender(<Layout />);

    expect(screen.getByRole("main")).toHaveFocus();
  });

  it("não rouba o foco quando a página nova já o pôs dentro do conteúdo (o título da página de erro)", () => {
    const { rerender } = render(<Layout />);

    showPage("Admin/Errors/NotFound");
    rerender(
      <Layout>
        <h1 tabIndex={-1} ref={(node) => node?.focus()}>
          Página não encontrada
        </h1>
      </Layout>,
    );

    expect(
      screen.getByRole("heading", { name: "Página não encontrada" }),
    ).toHaveFocus();
    expect(screen.getByRole("main")).not.toHaveFocus();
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
