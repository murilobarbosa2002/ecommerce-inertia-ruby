import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import ActivityFeed from "@/components/admin/activity-feed/ActivityFeed";
import {
  type ActivityData,
  type ActivityEvent,
} from "@/components/admin/activity-feed/ActivityFeed.types";

const { routerReloadMock } = vi.hoisted(() => ({
  routerReloadMock: vi.fn(),
}));

vi.mock("@inertiajs/react", () => ({ router: { reload: routerReloadMock } }));

function event(overrides: Partial<ActivityEvent>): ActivityEvent {
  return {
    id: 1,
    event_type: "login_succeeded",
    happened_at: "2026-11-22T10:00:00Z",
    admin_email: "admin@example.com",
    performed_by_admin_email: "admin@example.com",
    metadata: {},
    ...overrides,
  };
}

function activity(overrides: Partial<ActivityData> = {}): ActivityData {
  return {
    events: [event({})],
    page: 1,
    per_page: 10,
    total_count: 1,
    total_pages: 1,
    ...overrides,
  };
}

describe("ActivityFeed", () => {
  it("mostra o estado vazio quando não há eventos", () => {
    render(
      <ActivityFeed activity={activity({ events: [], total_count: 0 })} />,
    );

    expect(screen.getByText("Nenhum evento recente")).toBeInTheDocument();
  });

  it("descreve login_succeeded com o e-mail de quem logou", () => {
    render(
      <ActivityFeed
        activity={activity({
          events: [event({ event_type: "login_succeeded" })],
        })}
      />,
    );

    expect(screen.getByText("admin@example.com fez login")).toBeInTheDocument();
  });

  it("descreve login_failed usando o e-mail da conta quando existe", () => {
    render(
      <ActivityFeed
        activity={activity({
          events: [
            event({
              event_type: "login_failed",
              admin_email: "vitima@example.com",
            }),
          ],
        })}
      />,
    );

    expect(
      screen.getByText("Tentativa de login falhou para vitima@example.com"),
    ).toBeInTheDocument();
  });

  it("descreve login_failed usando o e-mail do metadata quando a conta não existe", () => {
    render(
      <ActivityFeed
        activity={activity({
          events: [
            event({
              event_type: "login_failed",
              admin_email: null,
              metadata: { email_address: "inexistente@example.com" },
            }),
          ],
        })}
      />,
    );

    expect(
      screen.getByText(
        "Tentativa de login falhou para inexistente@example.com",
      ),
    ).toBeInTheDocument();
  });

  it("descreve two_factor_reset_by_admin distinguindo quem agiu de quem foi afetado", () => {
    render(
      <ActivityFeed
        activity={activity({
          events: [
            event({
              event_type: "two_factor_reset_by_admin",
              admin_email: "alvo@example.com",
              performed_by_admin_email: "owner@example.com",
            }),
          ],
        })}
      />,
    );

    expect(
      screen.getByText("owner@example.com resetou o 2FA de alvo@example.com"),
    ).toBeInTheDocument();
  });

  it("descreve store_settings_updated só com quem agiu (não tem admin alvo)", () => {
    render(
      <ActivityFeed
        activity={activity({
          events: [
            event({
              event_type: "store_settings_updated",
              admin_email: null,
              performed_by_admin_email: "owner@example.com",
            }),
          ],
        })}
      />,
    );

    expect(
      screen.getByText("owner@example.com alterou as configurações da loja"),
    ).toBeInTheDocument();
  });

  it("mostra a data/hora de cada evento", () => {
    const { container } = render(<ActivityFeed activity={activity()} />);

    expect(container.querySelector("time")).toHaveAttribute(
      "datetime",
      "2026-11-22T10:00:00Z",
    );
  });

  async function openFilters(user: ReturnType<typeof userEvent.setup>) {
    await user.click(screen.getByRole("button", { name: "Filtros" }));
  }

  // O calendário renderiza dentro de um Portal do Radix Popover, fora do
  // container local de render(): precisa buscar no document inteiro.
  function clickFirstCalendarDay() {
    const button = document.querySelector<HTMLButtonElement>(
      "td[data-day] button",
    );
    if (!button) throw new Error("nenhum dia encontrado no calendário");
    fireEvent.click(button);
  }

  function localTime(timestamp: unknown): string {
    const date = new Date(timestamp as string);
    const pad = (value: number) => String(value).padStart(2, "0");
    return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  function lastReloadData(): Record<string, unknown> {
    const [call] = routerReloadMock.mock.calls[
      routerReloadMock.mock.calls.length - 1
    ] as [{ data: Record<string, unknown> }];
    return call.data;
  }

  it("abre o popover com as seções Período e Tipo de evento, todos os tipos marcados", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);

    expect(screen.getByText("Período")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Hoje" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ontem" })).toBeInTheDocument();
    expect(
      screen.getByRole("checkbox", { name: "Conta bloqueada" }),
    ).toBeChecked();
    expect(
      screen.getByRole("checkbox", { name: "Conta desbloqueada" }),
    ).toBeChecked();
  });

  it("recarrega só a prop activity ao desmarcar um tipo de evento, voltando pra página 1", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity({ page: 2 })} />);

    await openFilters(user);
    await user.click(screen.getByRole("checkbox", { name: "Conta bloqueada" }));

    expect(routerReloadMock).toHaveBeenCalledWith(
      expect.objectContaining({
        only: ["activity"],
        data: expect.objectContaining({
          activity_page: 1,
          activity_event_types: expect.not.stringContaining(
            "account_locked",
          ) as string,
        }) as Record<string, unknown>,
      }),
    );
  });

  it("mostra o número de filtros ativos no chip Filtros", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    const trigger = screen.getByRole("button", { name: /Filtros/ });
    expect(within(trigger).queryByText("1")).not.toBeInTheDocument();

    await openFilters(user);
    await user.click(screen.getByRole("checkbox", { name: "Conta bloqueada" }));

    expect(within(trigger).getByText("1")).toBeInTheDocument();
  });

  it("Hoje filtra o dia de hoje inteiro e marca o botão", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);
    await user.click(screen.getByRole("button", { name: "Hoje" }));

    expect(localTime(lastReloadData().activity_from)).toBe("00:00");
    expect(localTime(lastReloadData().activity_to)).toBe("23:59");
    expect(screen.getByRole("button", { name: "Hoje" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: "Ontem" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("um período escolhido conta como um filtro só, mesmo com início e fim", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);
    await user.click(screen.getByRole("button", { name: "Hoje" }));

    const trigger = screen.getByRole("button", { name: /Filtros/ });
    expect(within(trigger).getByText("1")).toBeInTheDocument();
  });

  it("clicar de novo no período marcado tira o filtro de período", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);
    await user.click(screen.getByRole("button", { name: "Ontem" }));
    await user.click(screen.getByRole("button", { name: "Ontem" }));

    expect(lastReloadData().activity_from).toBe("");
    expect(screen.getByRole("button", { name: "Ontem" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("recarrega com a data escolhida no calendário", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);
    clickFirstCalendarDay();

    expect(localTime(lastReloadData().activity_from)).toBe("00:00");
  });

  it("recarrega usando a hora escolhida em vez do padrão, quando a data já foi escolhida", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);
    clickFirstCalendarDay();
    await user.click(screen.getByLabelText("Hora de"));
    await user.click(screen.getByRole("button", { name: "08" }));
    await user.click(screen.getByRole("button", { name: "30" }));

    expect(localTime(lastReloadData().activity_from)).toBe("08:30");
  });

  it("limpar filtros restaura todos os tipos e o período", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);
    await user.click(screen.getByRole("checkbox", { name: "Conta bloqueada" }));
    await user.click(screen.getByRole("button", { name: "Hoje" }));
    await user.click(screen.getByRole("button", { name: "Limpar filtros" }));

    expect(
      screen.getByRole("checkbox", { name: "Conta bloqueada" }),
    ).toBeChecked();
    expect(screen.getByRole("button", { name: "Hoje" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    expect(lastReloadData().activity_from).toBe("");
  });

  it("sem filtro o vazio é o de sempre, sem botão de limpar", () => {
    render(
      <ActivityFeed activity={activity({ events: [], total_count: 0 })} />,
    );

    expect(screen.getByText("Nenhum evento recente")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Limpar filtros" }),
    ).not.toBeInTheDocument();
  });

  it("com filtro ativo e nenhum evento, o vazio explica e oferece Limpar filtros", async () => {
    const user = userEvent.setup();
    render(
      <ActivityFeed activity={activity({ events: [], total_count: 0 })} />,
    );

    await openFilters(user);
    await user.click(screen.getByRole("checkbox", { name: "Conta bloqueada" }));
    await user.keyboard("{Escape}");

    expect(
      screen.getByText("Nenhuma atividade com esses filtros"),
    ).toBeInTheDocument();

    routerReloadMock.mockClear();
    await user.click(
      screen.getAllByRole("button", { name: "Limpar filtros" })[0],
    );

    expect(lastReloadData().activity_event_types).toContain("account_locked");
  });

  it("navega de página recarregando com activity_page", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity({ page: 1, total_pages: 2 })} />);

    await user.click(screen.getByRole("button", { name: "Próxima" }));

    expect(routerReloadMock).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ activity_page: 2 }) as Record<
          string,
          unknown
        >,
      }),
    );
  });
});
