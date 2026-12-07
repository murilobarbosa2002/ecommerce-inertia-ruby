import { render, screen, within } from "@testing-library/react";
import { Lock, LogIn } from "lucide-react";
import { describe, expect, it } from "vitest";

import Timeline from "@/components/admin/timeline/Timeline";
import { type TimelineItem } from "@/components/admin/timeline/Timeline.types";

const NOW = new Date(2026, 10, 30, 15, 0);

function item(overrides: Partial<TimelineItem> & { id: number }): TimelineItem {
  return {
    icon: LogIn,
    tone: "bg-success-soft text-success-text",
    content: `Evento ${String(overrides.id)}`,
    happenedAt: new Date(2026, 10, 30, 9, 30).toISOString(),
    ...overrides,
  };
}

function renderTimeline(items: TimelineItem[]) {
  return render(
    <Timeline
      items={items}
      emptyTitle="Nada por aqui"
      emptyDescription="Sem eventos."
      now={NOW}
    />,
  );
}

describe("Timeline", () => {
  it("sem itens, mostra o estado vazio", () => {
    renderTimeline([]);

    expect(
      screen.getByRole("heading", { name: "Nada por aqui" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Sem eventos.")).toBeInTheDocument();
  });

  it("agrupa por dia, com Hoje e Ontem nomeados e um título por grupo", () => {
    renderTimeline([
      item({ id: 1 }),
      item({ id: 2, happenedAt: new Date(2026, 10, 29, 22, 0).toISOString() }),
      item({ id: 3, happenedAt: new Date(2026, 10, 20, 10, 0).toISOString() }),
    ]);

    expect(screen.getByRole("region", { name: "Hoje" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Ontem" })).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: /20 de novembro/i }),
    ).toBeInTheDocument();
  });

  it("cada evento fica no grupo do próprio dia", () => {
    renderTimeline([
      item({ id: 1 }),
      item({ id: 2, happenedAt: new Date(2026, 10, 29, 22, 0).toISOString() }),
    ]);

    expect(
      within(screen.getByRole("region", { name: "Hoje" })).getByText(
        "Evento 1",
      ),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("region", { name: "Ontem" })).getByText(
        "Evento 2",
      ),
    ).toBeInTheDocument();
  });

  it("mostra o horário em mono, com o instante exato em dateTime", () => {
    const happenedAt = new Date(2026, 10, 30, 9, 30).toISOString();
    const { container } = renderTimeline([item({ id: 1, happenedAt })]);

    const time = container.querySelector("time");
    expect(time).toHaveAttribute("datetime", happenedAt);
    expect(time).toHaveClass("font-mono");
    expect(time?.textContent).toMatch(/09:30/);
  });

  it("mostra o ícone escondido do leitor de tela, com o tom do evento", () => {
    const { container } = renderTimeline([
      item({ id: 1, icon: Lock, tone: "bg-danger-soft text-danger-text" }),
    ]);

    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg?.parentElement).toHaveClass("bg-danger-soft");
  });

  it("mostra a marca do tipo (badge), quando há", () => {
    renderTimeline([item({ id: 1, badge: <span>login_succeeded</span> })]);

    expect(screen.getByText("login_succeeded")).toBeInTheDocument();
  });

  it("é uma lista ordenada por dia", () => {
    renderTimeline([item({ id: 1 }), item({ id: 2 })]);

    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByRole("list")).toBeInTheDocument();
  });

  it("o título de cada dia é h3 por padrão e h4 dentro de um bloco que já tem h3", () => {
    const { rerender } = renderTimeline([item({ id: 1 })]);
    expect(
      screen.getByRole("heading", { level: 3, name: "Hoje" }),
    ).toBeInTheDocument();

    rerender(
      <Timeline
        items={[item({ id: 1 })]}
        emptyTitle="Nada"
        headingLevel={4}
        now={NOW}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 4, name: "Hoje" }),
    ).toBeInTheDocument();
  });

  it("mostra a ação do estado vazio só quando não há itens", () => {
    const { rerender } = render(
      <Timeline
        items={[]}
        emptyTitle="Nada"
        emptyAction={<button type="button">Limpar</button>}
        now={NOW}
      />,
    );

    expect(screen.getByRole("button", { name: "Limpar" })).toBeInTheDocument();

    rerender(
      <Timeline
        items={[item({ id: 1 })]}
        emptyTitle="Nada"
        emptyAction={<button type="button">Limpar</button>}
        now={NOW}
      />,
    );

    expect(
      screen.queryByRole("button", { name: "Limpar" }),
    ).not.toBeInTheDocument();
  });
});
