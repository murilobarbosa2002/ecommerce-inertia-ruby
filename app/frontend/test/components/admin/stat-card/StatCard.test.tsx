import { render, screen } from "@testing-library/react";
import { Users } from "lucide-react";
import { MotionConfig } from "motion/react";
import { describe, expect, it, vi } from "vitest";

import StatCard from "@/components/admin/stat-card/StatCard";

const valueText = (text: string) =>
  screen.getByText(text, { selector: ".sr-only" });

describe("StatCard", () => {
  it("mostra o valor e o rótulo recebidos", () => {
    render(<StatCard icon={Users} label="Admins" value={7} />);

    expect(valueText("7")).toBeInTheDocument();
    expect(screen.getByText("Admins")).toBeInTheDocument();
  });

  it("mostra o valor zero (não esconde/trata como vazio)", () => {
    render(<StatCard icon={Users} label="Admins" value={0} />);

    expect(valueText("0")).toBeInTheDocument();
  });

  it("o valor é lido pelo leitor de tela como texto, e as colunas do odômetro ficam escondidas", () => {
    const { container } = render(
      <StatCard icon={Users} label="Admins" value={128} />,
    );

    expect(valueText("128")).toBeInTheDocument();
    expect(
      container.querySelector("[aria-hidden='true'] [data-odometer='digit']"),
    ).not.toBeNull();
  });

  it("com movimento reduzido, mostra o valor final já no lugar", () => {
    const { container } = render(
      <MotionConfig reducedMotion="always">
        <StatCard icon={Users} label="Admins" value={7} />
      </MotionConfig>,
    );

    expect(
      container.querySelector<HTMLElement>("[data-odometer='digit']")?.style
        .transform,
    ).toBe("translateY(-8.4em)");
  });

  describe("estados", () => {
    it("sem dado (null), mostra um traço e o texto de vazio para o leitor de tela", () => {
      render(
        <StatCard
          icon={Users}
          label="Admins"
          value={null}
          emptyLabel="Sem dados"
        />,
      );

      expect(screen.getByText("—")).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText("Sem dados")).toHaveClass("sr-only");
    });

    it("carregando, mostra o esqueleto e marca o cartão como ocupado", () => {
      const { container } = render(
        <StatCard icon={Users} label="Admins" value={7} loading />,
      );

      expect(container.querySelector("[aria-busy='true']")).not.toBeNull();
      expect(screen.queryByText("7", { selector: ".sr-only" })).toBeNull();
    });

    it("com erro, mostra a mensagem como alerta no lugar do valor", () => {
      render(
        <StatCard
          icon={Users}
          label="Admins"
          value={7}
          error="Não foi possível carregar"
        />,
      );

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Não foi possível carregar",
      );
      expect(screen.queryByText("7", { selector: ".sr-only" })).toBeNull();
    });
  });

  describe("variação e tendência (só com dado real)", () => {
    it("sem delta nem trend, não renderiza nenhum dos dois", () => {
      const { container } = render(
        <StatCard icon={Users} label="Admins" value={7} />,
      );

      expect(container.querySelector("[data-stat-delta]")).toBeNull();
      expect(screen.queryByRole("img")).toBeNull();
    });

    it("com delta, mostra o texto e o tom", () => {
      const { container } = render(
        <StatCard
          icon={Users}
          label="Admins"
          value={7}
          delta={{ label: "+1 esta semana", tone: "positive" }}
        />,
      );

      expect(screen.getByText("+1 esta semana")).toBeInTheDocument();
      expect(container.querySelector("[data-stat-delta]")).toHaveAttribute(
        "data-stat-delta",
        "positive",
      );
    });

    it("com trend, mostra o mini-gráfico com o rótulo acessível", () => {
      vi.stubGlobal("IntersectionObserver", undefined);
      render(
        <StatCard
          icon={Users}
          label="Admins"
          value={7}
          trend={{ values: [1, 3, 2, 5], label: "Tendência dos últimos dias" }}
        />,
      );

      expect(
        screen.getByRole("img", { name: "Tendência dos últimos dias" }),
      ).toBeInTheDocument();
      vi.unstubAllGlobals();
    });

    it("carregando ou com erro, esconde variação e tendência", () => {
      const { rerender } = render(
        <StatCard
          icon={Users}
          label="Admins"
          value={7}
          loading
          delta={{ label: "+1", tone: "positive" }}
        />,
      );
      expect(screen.queryByText("+1")).toBeNull();

      rerender(
        <StatCard
          icon={Users}
          label="Admins"
          value={7}
          error="Falha"
          delta={{ label: "+1", tone: "positive" }}
        />,
      );
      expect(screen.queryByText("+1")).toBeNull();
    });
  });
});
