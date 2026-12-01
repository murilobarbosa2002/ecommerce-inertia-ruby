import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import PageHeader from "@/components/admin/page-header/PageHeader";
import PanelLayout from "@/components/admin/panel-layout/PanelLayout";

vi.mock("@inertiajs/react", () => ({
  Head: () => null,
  Link: "a",
  router: { delete: vi.fn() },
  usePage: () => ({
    props: {
      current_admin_permissions: [],
      current_admin_two_factor_enabled: true,
      current_admin: {
        email_address: "ana@loja.com",
        first_name: "Ana",
        last_name: "Souza",
        role_name: "Gerente",
      },
      store: { name: null, logo_url: null },
    },
    component: "Admin/Dashboard/Show",
    url: "/",
  }),
}));

type Callback = (entries: Partial<IntersectionObserverEntry>[]) => void;

let observers: { callback: Callback; options?: IntersectionObserverInit }[] =
  [];

class FakeIntersectionObserver {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();

  constructor(callback: Callback, options?: IntersectionObserverInit) {
    observers.push({ callback, options });
  }
}

const setHeaderVisible = (isIntersecting: boolean) => {
  act(() => {
    observers.forEach(({ callback }) => {
      callback([{ isIntersecting }]);
    });
  });
};

const barAction = (): HTMLElement => {
  const element = document.querySelector<HTMLElement>("[data-bar-action]");
  if (!element) throw new Error("ação da barra não encontrada");
  return element;
};

describe("ação principal condensada na barra superior", () => {
  beforeEach(() => {
    observers = [];
    vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const renderPage = (action?: React.ReactNode) =>
    render(
      <PanelLayout titleKey="admin.admins.index.title">
        <PageHeader title="Admins" action={action} />
      </PanelLayout>,
    );

  it("começa escondida e fica inerte, fora da ordem de foco", () => {
    renderPage(<button>Novo admin</button>);

    expect(barAction()).toHaveAttribute("data-bar-action", "hidden");
    expect(barAction()).toHaveAttribute("aria-hidden", "true");
    expect(barAction()).toHaveAttribute("inert");
  });

  it("aparece na barra quando o cabeçalho rola pra fora e some quando volta", () => {
    renderPage(<button>Novo admin</button>);

    setHeaderVisible(false);
    expect(barAction()).toHaveAttribute("data-bar-action", "visible");
    expect(barAction()).not.toHaveAttribute("inert");
    expect(barAction()).toHaveTextContent("Novo admin");

    setHeaderVisible(true);
    expect(barAction()).toHaveAttribute("data-bar-action", "hidden");
  });

  it("observa com folga de 60px no topo, pra contar a barra de 48px", () => {
    renderPage(<button>Novo admin</button>);

    expect(
      observers.some(
        ({ options }) => options?.rootMargin === "-60px 0px 0px 0px",
      ),
    ).toBe(true);
  });

  it("sem ação no cabeçalho, a barra nunca mostra nada", () => {
    renderPage();

    setHeaderVisible(false);

    expect(barAction()).toHaveAttribute("data-bar-action", "hidden");
  });

  it("a ação do cabeçalho continua no cabeçalho; a barra ganha uma cópia só ao rolar", () => {
    renderPage(<button>Novo admin</button>);
    expect(screen.getAllByRole("button", { name: "Novo admin" })).toHaveLength(
      1,
    );

    setHeaderVisible(false);

    expect(screen.getAllByRole("button", { name: "Novo admin" })).toHaveLength(
      2,
    );
  });
});
