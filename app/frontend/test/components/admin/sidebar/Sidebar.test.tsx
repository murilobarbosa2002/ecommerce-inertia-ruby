import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Home } from "lucide-react";
import { describe, expect, it, vi } from "vitest";

import Sidebar from "@/components/admin/sidebar/Sidebar";
import SidebarBrand from "@/components/admin/sidebar-brand/SidebarBrand";
import SidebarItem from "@/components/admin/sidebar-item/SidebarItem";
import SidebarNav from "@/components/admin/sidebar-nav/SidebarNav";
import { CommandPaletteContext } from "@/components/admin/command-palette/CommandPaletteContext";
import SidebarSearch from "@/components/admin/sidebar-search/SidebarSearch";
import { type NavSection } from "@/lib/navigation/navigation.types";

vi.mock("@inertiajs/react", () => ({ Link: "a" }));

const sections: NavSection[] = [
  {
    key: "general",
    labelKey: "shared.panelLayout.sections.general",
    items: [
      {
        key: "dashboard",
        labelKey: "shared.panelLayout.nav.dashboard",
        icon: Home,
        href: () => "/",
      },
      {
        key: "admins",
        labelKey: "shared.panelLayout.nav.admins",
        icon: Home,
        href: () => "/admin/admins",
      },
    ],
  },
];

describe("SidebarBrand", () => {
  it("mostra o nome da loja e a inicial como marca sem logo", () => {
    const { container } = render(
      <SidebarBrand name="Loja Aurora" logoUrl={null} />,
    );

    expect(screen.getByText("Loja Aurora")).toBeInTheDocument();
    expect(screen.getByText("L")).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelector("svg")).not.toBeInTheDocument();
    expect(container.querySelector("img")).not.toBeInTheDocument();
  });

  it("mostra o subtítulo abaixo do nome, e some recolhida", () => {
    const { rerender } = render(
      <SidebarBrand name="Loja" subtitle="Produção" logoUrl={null} />,
    );
    expect(screen.getByText("Produção")).toBeInTheDocument();

    rerender(
      <SidebarBrand name="Loja" subtitle="Produção" logoUrl={null} collapsed />,
    );
    expect(screen.queryByText("Produção")).toBeNull();
  });

  it("volta pra inicial da loja quando a imagem do logo não carrega", () => {
    const { container } = render(
      <SidebarBrand name="Loja Aurora" logoUrl="/quebrado.png" />,
    );

    fireEvent.error(screen.getByRole("presentation"));

    expect(container.querySelector("img")).not.toBeInTheDocument();
    expect(screen.getByText("L")).toBeInTheDocument();
  });

  it("tenta de novo quando o logo muda depois de uma falha", () => {
    const { container, rerender } = render(
      <SidebarBrand name="Loja Aurora" logoUrl="/quebrado.png" />,
    );
    fireEvent.error(screen.getByRole("presentation"));

    rerender(<SidebarBrand name="Loja Aurora" logoUrl="/novo.png" />);

    expect(container.querySelector("img")).toHaveAttribute("src", "/novo.png");
  });

  it("usa o logo quando há um, como imagem decorativa", () => {
    const { container } = render(
      <SidebarBrand name="Loja" logoUrl="/logo.png" />,
    );

    const img = container.querySelector("img");
    expect(img).toHaveAttribute("src", "/logo.png");
    expect(img).toHaveAttribute("alt", "");
  });

  it("recolhida, esconde o nome da tela mas o mantém pro leitor de tela", () => {
    render(<SidebarBrand name="Loja Aurora" logoUrl={null} collapsed />);

    expect(screen.getByText("Loja Aurora")).toHaveClass("sr-only");
  });
});

describe("SidebarBrand (borda)", () => {
  it("não tem linha divisória por padrão e a liga com bordered", () => {
    const { container, rerender } = render(
      <SidebarBrand name="Loja" logoUrl={null} />,
    );
    expect(container.firstChild).not.toHaveClass("border-b");

    rerender(<SidebarBrand name="Loja" logoUrl={null} bordered />);
    expect(container.firstChild).toHaveClass("border-b");
  });

  it("a marca tem 26px, com o degradê do acento ao ciano quando não há logo", () => {
    const { container } = render(<SidebarBrand name="Loja" logoUrl={null} />);

    expect(container.querySelector("span")).toHaveClass(
      "size-6.5",
      "rounded-[7px]",
      "bg-linear-to-br",
    );
  });
});

describe("SidebarItem", () => {
  it("é um link com o rótulo e o destino", () => {
    render(
      <SidebarItem
        icon={Home}
        label="Admins"
        href="/admin/admins"
        active={false}
      />,
    );

    expect(screen.getByRole("link", { name: "Admins" })).toHaveAttribute(
      "href",
      "/admin/admins",
    );
  });

  it("marca aria-current=page só quando ativo", () => {
    const { rerender } = render(
      <SidebarItem icon={Home} label="Admins" href="/a" active />,
    );
    expect(screen.getByRole("link")).toHaveAttribute("aria-current", "page");

    rerender(
      <SidebarItem icon={Home} label="Admins" href="/a" active={false} />,
    );
    expect(screen.getByRole("link")).not.toHaveAttribute("aria-current");
  });

  it("destaca o ativo com o texto principal, sem fundo próprio (a pílula passa por baixo)", () => {
    render(<SidebarItem icon={Home} label="Admins" href="/a" active />);

    expect(screen.getByRole("link")).toHaveClass("text-fg", "z-10");
    expect(screen.getByRole("link")).not.toHaveClass("bg-accent-soft");
  });

  it("o item tem 32px de altura, ícone de 17px e raio de 7px", () => {
    const { container } = render(
      <SidebarItem icon={Home} label="Admins" href="/a" active={false} />,
    );

    expect(screen.getByRole("link")).toHaveClass("h-8", "rounded-[7px]");
    expect(container.querySelector("svg")).toHaveClass("size-[17px]");
  });

  it("recolhido, o rótulo vira texto só pra leitor de tela", () => {
    render(
      <SidebarItem
        icon={Home}
        label="Admins"
        href="/a"
        active={false}
        collapsed
      />,
    );

    expect(screen.getByText("Admins")).toHaveClass("sr-only");
    expect(screen.getByRole("link", { name: "Admins" })).toBeInTheDocument();
  });

  it("recolhido, mostra o rótulo num tooltip ao focar", async () => {
    const user = userEvent.setup();
    render(
      <SidebarItem
        icon={Home}
        label="Admins"
        href="/a"
        active={false}
        collapsed
      />,
    );

    await user.tab();

    expect(await screen.findByRole("tooltip")).toHaveTextContent("Admins");
  });

  it("chama onNavigate ao clicar", async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    render(
      <SidebarItem
        icon={Home}
        label="Admins"
        href="#"
        active={false}
        onNavigate={onNavigate}
      />,
    );

    await user.click(screen.getByRole("link", { name: "Admins" }));

    expect(onNavigate).toHaveBeenCalledOnce();
  });
});

describe("SidebarNav", () => {
  it("agrupa os itens sob o título da seção", () => {
    render(<SidebarNav sections={sections} activeItemKey={null} />);

    expect(screen.getByText("Geral")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("marca como atual só o item cuja chave é a ativa", () => {
    render(<SidebarNav sections={sections} activeItemKey="admins" />);

    expect(screen.getByRole("link", { name: "Admins" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Painel" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("recolhida, esconde o título da seção", () => {
    render(<SidebarNav sections={sections} activeItemKey={null} collapsed />);

    expect(screen.queryByText("Geral")).not.toBeInTheDocument();
  });

  it("é uma região de navegação rotulada", () => {
    render(<SidebarNav sections={sections} activeItemKey={null} />);

    expect(
      screen.getByRole("navigation", { name: "Navegação principal" }),
    ).toBeInTheDocument();
  });

  // Bug real (ver docs/bugs/code-structure.md): com só overflow-y-auto, a
  // spec de overflow do CSS força overflow-x computado pra auto também, e o
  // navegador chega a desenhar a barra de rolagem horizontal nativa durante
  // a transição de largura do <aside> ao expandir (rótulo já visível, nav
  // ainda estreito). overflow-x-hidden explícito evita essa barra. jsdom não
  // calcula layout, então o teste é na classe (causa raiz), não no scrollbar
  // em si — medido com dados reais de navegador antes dessa correção.
  it("nunca deixa o eixo X rolar, pra não desenhar a barra nativa durante a transição de largura", () => {
    const { container } = render(
      <SidebarNav sections={sections} activeItemKey={null} />,
    );

    expect(container.querySelector("nav")).toHaveClass("overflow-x-hidden");
  });
});

describe("Sidebar", () => {
  const baseProps = {
    sections,
    activeItemKey: null,
    account: {
      name: "Ana Souza",
      email: "ana@example.com",
      roleName: "owner",
      profileHref: "/admin/profile",
      onSignOut: vi.fn(),
    },
    brandName: "Loja",
    logoUrl: null,
    onToggleCollapsed: vi.fn(),
  };

  it("não tem o botão de recolher dentro da barra lateral (ele fica na barra superior)", () => {
    render(<Sidebar {...baseProps} collapsed={false} />);

    expect(screen.queryByRole("button", { name: "Recolher menu" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Expandir menu" })).toBeNull();
  });

  it("a largura acompanha o estado", () => {
    const { container, rerender } = render(
      <Sidebar {...baseProps} collapsed={false} />,
    );
    expect(container.querySelector("aside")).toHaveClass("w-61");

    rerender(<Sidebar {...baseProps} collapsed />);
    expect(container.querySelector("aside")).toHaveClass("w-15");
  });

  it("some no mobile (a navegação vem pelo drawer)", () => {
    const { container } = render(<Sidebar {...baseProps} collapsed={false} />);

    expect(container.querySelector("aside")).toHaveClass("hidden", "lg:flex");
  });

  it("tem respiro e espaço entre blocos de 10px, em vidro de 22px", () => {
    const { container } = render(<Sidebar {...baseProps} collapsed={false} />);

    expect(container.querySelector("aside")).toHaveClass(
      "p-2.5",
      "gap-2.5",
      "glass-surface-strong",
    );
  });

  it("a marca não tem linha divisória embaixo", () => {
    const { container } = render(<Sidebar {...baseProps} collapsed={false} />);

    const brand = container.querySelector("aside > div");
    expect(brand).not.toHaveClass("border-b");
  });
});

describe("SidebarItem — contador", () => {
  it("mostra o contador real ao lado do rótulo", () => {
    const { container } = render(
      <SidebarItem
        icon={Home}
        label="Admins"
        href="/a"
        active={false}
        count={12}
      />,
    );

    const count = container.querySelector("[data-sidebar-count]");
    expect(count).toHaveTextContent("12");
    expect(count).toHaveClass("font-mono", "text-fg-subtle");
    expect(count).not.toHaveClass("rounded-full");
  });

  it("mostra o zero (a contagem 0 não some)", () => {
    const { container } = render(
      <SidebarItem
        icon={Home}
        label="Admins"
        href="/a"
        active={false}
        count={0}
      />,
    );

    expect(container.querySelector("[data-sidebar-count]")).toHaveTextContent(
      "0",
    );
  });

  it("sem contador, não renderiza a pílula", () => {
    const { container } = render(
      <SidebarItem icon={Home} label="Admins" href="/a" active={false} />,
    );

    expect(container.querySelector("[data-sidebar-count]")).toBeNull();
  });

  it("recolhido, esconde o contador", () => {
    const { container } = render(
      <SidebarItem
        icon={Home}
        label="Admins"
        href="/a"
        active={false}
        count={12}
        collapsed
      />,
    );

    expect(container.querySelector("[data-sidebar-count]")).toBeNull();
  });
});

describe("SidebarNav — contadores e pílula", () => {
  const withCounts: NavSection[] = [
    {
      key: "admin",
      labelKey: "shared.panelLayout.sections.administration",
      items: [
        {
          key: "admins",
          labelKey: "shared.panelLayout.nav.admins",
          icon: Home,
          href: () => "/admin/admins",
          countKey: "admins",
        },
        {
          key: "roles",
          labelKey: "shared.panelLayout.nav.roles",
          icon: Home,
          href: () => "/admin/roles",
          countKey: "roles",
        },
      ],
    },
  ];

  it("passa a contagem de cada item pela chave", () => {
    const { container } = render(
      <SidebarNav
        sections={withCounts}
        activeItemKey={null}
        counts={{ admins: 3, roles: 5 }}
      />,
    );

    const counts = [...container.querySelectorAll("[data-sidebar-count]")].map(
      (element) => element.textContent,
    );
    expect(counts).toEqual(["3", "5"]);
  });

  it("item cuja contagem não veio (sem permissão) não mostra contador", () => {
    const { container } = render(
      <SidebarNav
        sections={withCounts}
        activeItemKey={null}
        counts={{ roles: 5 }}
      />,
    );

    const counts = [...container.querySelectorAll("[data-sidebar-count]")].map(
      (element) => element.textContent,
    );
    expect(counts).toEqual(["5"]);
  });

  it("tem uma pílula deslizante decorativa, sem transição com movimento reduzido", () => {
    const { container } = render(
      <SidebarNav sections={withCounts} activeItemKey="admins" />,
    );

    const pill = container.querySelector("[data-sidebar-pill]");
    expect(pill).toHaveAttribute("aria-hidden", "true");
    expect(pill).toHaveClass("sidebar-pill", "motion-reduce:transition-none");
  });
});

describe("SidebarSearch", () => {
  function renderSearch(collapsed = false) {
    const setOpen = vi.fn<(open: boolean) => void>();
    render(
      <CommandPaletteContext.Provider value={{ open: false, setOpen }}>
        <SidebarSearch collapsed={collapsed} />
      </CommandPaletteContext.Provider>,
    );

    return setOpen;
  }

  it("é um botão ativo com o atalho ⌘K que anuncia um diálogo", () => {
    renderSearch();

    const button = screen.getByRole("button", { name: "Buscar" });
    expect(button).toBeEnabled();
    expect(button).toHaveAttribute("aria-haspopup", "dialog");
    expect(screen.getByText("⌘K")).toBeInTheDocument();
  });

  it("usa a borda de campo (--field), mais clara que a divisória, para o controle se destacar", () => {
    renderSearch();

    const button = screen.getByRole("button", { name: "Buscar" });
    expect(button).toHaveClass("border-field");
    expect(button).not.toHaveClass("border-line-strong");
  });

  it("recolhida, mostra só o ícone, mantendo o nome acessível com o atalho", () => {
    renderSearch(true);

    expect(screen.queryByText("⌘K")).toBeNull();
    expect(screen.getByRole("button", { name: "Buscar (⌘K)" })).toBeEnabled();
  });

  it("ao ser clicado, abre a paleta de comandos", async () => {
    const user = userEvent.setup();
    const setOpen = renderSearch();

    await user.click(screen.getByRole("button", { name: "Buscar" }));

    expect(setOpen).toHaveBeenCalledWith(true);
  });

  it("sem a paleta montada (fora do painel), clicar não quebra", async () => {
    const user = userEvent.setup();
    render(<SidebarSearch />);

    await user.click(screen.getByRole("button", { name: "Buscar" }));

    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("Sidebar — usuário no rodapé", () => {
  const account = {
    name: "Ana Souza",
    email: "ana@example.com",
    roleName: "owner",
    profileHref: "/admin/profile",
    onSignOut: vi.fn(),
  };
  const props = {
    sections,
    activeItemKey: null,
    account,
    brandName: "Loja",
    logoUrl: null,
    onToggleCollapsed: vi.fn(),
  };

  it("mostra o nome e o papel do admin no rodapé da barra lateral", () => {
    render(<Sidebar {...props} collapsed={false} />);

    expect(screen.getByText("Ana Souza")).toBeInTheDocument();
    expect(screen.getByText("owner")).toBeInTheDocument();
  });

  it("recolhida, mostra só o avatar do usuário", () => {
    render(<Sidebar {...props} collapsed />);

    expect(screen.queryByText("owner")).toBeNull();
  });

  it("tem a busca entre a marca e a navegação", () => {
    const { container } = render(<Sidebar {...props} collapsed={false} />);

    expect(container.querySelector("[data-sidebar-search]")).not.toBeNull();
  });
});
