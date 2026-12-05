import { render, screen, within } from "@testing-library/react";
import { Users } from "lucide-react";
import { describe, expect, it } from "vitest";

import PageHeader from "@/components/admin/page-header/PageHeader";

describe("PageHeader", () => {
  it("mostra o título como heading", () => {
    render(<PageHeader title="Painel" />);

    expect(screen.getByRole("heading", { name: "Painel" })).toBeInTheDocument();
  });

  it("mostra a descrição quando informada", () => {
    render(<PageHeader title="Painel" description="Visão geral" />);

    expect(screen.getByText("Visão geral")).toBeInTheDocument();
  });

  it("não mostra nenhum parágrafo de descrição quando não informada", () => {
    render(<PageHeader title="Painel" />);

    expect(screen.queryByText("Visão geral")).not.toBeInTheDocument();
  });

  it("mostra a ação quando informada", () => {
    render(<PageHeader title="Painel" action={<button>Nova ação</button>} />);

    expect(
      screen.getByRole("button", { name: "Nova ação" }),
    ).toBeInTheDocument();
  });

  describe("variantes", () => {
    it("lista é o padrão, com título de 26px", () => {
      const { container } = render(<PageHeader title="Admins" />);

      expect(container.firstChild).toHaveAttribute("data-page-header", "list");
      expect(screen.getByRole("heading")).toHaveClass("text-[26px]");
    });

    it("hero tem o título maior, de 30px", () => {
      const { container } = render(
        <PageHeader title="Painel" variant="hero" />,
      );

      expect(container.firstChild).toHaveAttribute("data-page-header", "hero");
      expect(screen.getByRole("heading")).toHaveClass("text-[30px]");
    });

    it("o título tem altura de linha 1,15, que o tamanho do texto não pode apagar", () => {
      render(<PageHeader title="Admins" />);

      expect(screen.getByRole("heading")).toHaveClass("leading-[1.15]");
    });
  });

  describe("tile de ícone", () => {
    it("aparece com o ícone, decorativo e de 48px", () => {
      const { container } = render(<PageHeader title="Admins" icon={Users} />);

      const tile = container.querySelector("[data-page-header-tile]");
      expect(tile).toHaveAttribute("aria-hidden", "true");
      expect(tile).toHaveClass("icon-tile", "size-12");
    });

    it("não aparece sem ícone", () => {
      const { container } = render(<PageHeader title="Admins" />);

      expect(
        container.querySelector("[data-page-header-tile]"),
      ).not.toBeInTheDocument();
    });

    it("na variante formulário o botão voltar ocupa o lugar do tile", () => {
      const { container } = render(
        <PageHeader
          title="Novo admin"
          variant="form"
          icon={Users}
          backHref="/admin/admins"
        />,
      );

      expect(screen.getByRole("link", { name: "Voltar" })).toHaveAttribute(
        "href",
        "/admin/admins",
      );
      expect(
        container.querySelector("[data-page-header-tile]"),
      ).not.toBeInTheDocument();
    });

    it("fora da variante formulário, backHref não vira botão voltar", () => {
      render(<PageHeader title="Admins" backHref="/admin/admins" />);

      expect(screen.queryByRole("link", { name: "Voltar" })).toBeNull();
    });
  });

  describe("eyebrow", () => {
    it("mostra a seção e o contexto separados por um ponto decorativo", () => {
      const { container } = render(
        <PageHeader
          title="Admins"
          eyebrow={{
            section: "Administração",
            context: "Requer manage_admins",
          }}
        />,
      );

      const eyebrow = container.querySelector("[data-page-header-eyebrow]");
      expect(eyebrow).toHaveTextContent("AdministraçãoRequer manage_admins");
      expect(eyebrow).toHaveClass("uppercase", "font-mono");
      expect(
        eyebrow?.querySelector("[aria-hidden='true']"),
      ).toBeInTheDocument();
    });

    it("o contexto vira um selo de acento em mono, como no protótipo", () => {
      render(
        <PageHeader
          title="Admins"
          eyebrow={{
            section: "Administração",
            context: "Requer manage_admins",
          }}
        />,
      );

      expect(screen.getByText("Requer manage_admins")).toHaveClass(
        "rounded-full",
        "bg-accent-soft",
        "text-accent-text",
        "font-mono",
      );
    });

    it("o meta aparece como texto simples em mono, sem selo, depois de um ponto", () => {
      const { container } = render(
        <PageHeader
          title="Painel"
          eyebrow={{ section: "Geral", meta: "segunda-feira, 30 de novembro" }}
        />,
      );

      const meta = container.querySelector("[data-page-header-meta]");
      expect(meta).toHaveTextContent("segunda-feira, 30 de novembro");
      expect(meta).not.toHaveClass("bg-accent-soft", "rounded-full");
      expect(
        container
          .querySelector("[data-page-header-eyebrow]")
          ?.querySelector("[aria-hidden='true']"),
      ).toBeInTheDocument();
    });

    it("só com a seção, não desenha o separador", () => {
      const { container } = render(
        <PageHeader title="Painel" eyebrow={{ section: "Geral" }} />,
      );

      expect(
        container.querySelector("[data-page-header-eyebrow] [aria-hidden]"),
      ).toBeNull();
    });

    it("sem eyebrow, não renderiza a linha", () => {
      const { container } = render(<PageHeader title="Painel" />);

      expect(
        container.querySelector("[data-page-header-eyebrow]"),
      ).not.toBeInTheDocument();
    });
  });

  describe("faixa de métricas (só com dado)", () => {
    it("mostra valor e rótulo de cada métrica", () => {
      const { container } = render(
        <PageHeader
          title="Admins"
          metrics={[
            { value: 2, label: "total" },
            { value: 0, label: "bloqueados" },
          ]}
        />,
      );

      const strip = within(container);
      expect(strip.getByText("total")).toBeInTheDocument();
      expect(strip.getByText("bloqueados")).toBeInTheDocument();
      expect(strip.getByText("2")).toHaveClass("font-mono");
      expect(strip.getByText("0")).toBeInTheDocument();
    });

    it("a métrica viva ganha o ponto verde decorativo", () => {
      const { container } = render(
        <PageHeader
          title="Admins"
          metrics={[{ value: 2, label: "com 2FA", live: true }]}
        />,
      );

      expect(container.querySelector(".live-dot")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });

    it("sem métricas, ou com lista vazia, não desenha a faixa", () => {
      const { container, rerender } = render(<PageHeader title="Admins" />);
      expect(
        container.querySelector("[data-page-header-metrics]"),
      ).not.toBeInTheDocument();

      rerender(<PageHeader title="Admins" metrics={[]} />);
      expect(
        container.querySelector("[data-page-header-metrics]"),
      ).not.toBeInTheDocument();
    });
  });

  it("mostra as abas no pé do cabeçalho e o selo ao lado do título", () => {
    render(
      <PageHeader
        title="Admins"
        tabs={<div role="tablist">abas</div>}
        badge={<span>Rascunho</span>}
      />,
    );

    expect(screen.getByRole("tablist")).toBeInTheDocument();
    expect(screen.getByText("Rascunho")).toBeInTheDocument();
  });

  describe("fundo e borda", () => {
    it("o hero tem o feixe girando na borda; lista e formulário, o filete fixo", () => {
      const { container, rerender } = render(
        <PageHeader title="Painel" variant="hero" />,
      );
      expect(container.firstChild).toHaveClass("header-beam");
      expect(container.firstChild).not.toHaveClass("header-ring");

      rerender(<PageHeader title="Admins" variant="list" />);
      expect(container.firstChild).toHaveClass("header-ring");
      expect(container.firstChild).not.toHaveClass("header-beam");

      rerender(<PageHeader title="Novo" variant="form" />);
      expect(container.firstChild).toHaveClass("header-ring");
    });

    it("tem o grão decorativo em todas as variantes", () => {
      const { container } = render(<PageHeader title="Admins" />);

      expect(container.querySelector(".grain-overlay")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });

    it("a aurora é mais suave fora do hero", () => {
      const { container, rerender } = render(
        <PageHeader title="Admins" variant="list" />,
      );
      const aurora = () => container.querySelector("[data-page-header-aurora]");
      expect(aurora()).toHaveClass("header-aurora", "opacity-40");

      rerender(<PageHeader title="Painel" variant="hero" />);
      expect(aurora()).toHaveClass("header-aurora");
      expect(aurora()).not.toHaveClass("opacity-40");
    });
  });
});
