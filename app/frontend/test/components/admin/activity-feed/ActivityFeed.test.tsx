import { render, screen, waitFor, within } from "@testing-library/react";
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

function byDescription(text: string) {
  return screen.getByText(
    (_, element) => element?.tagName === "P" && element.textContent === text,
  );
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

    expect(byDescription("admin@example.com fez login")).toBeInTheDocument();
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
      byDescription("Tentativa de login falhou para vitima@example.com"),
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
      byDescription("Tentativa de login falhou para inexistente@example.com"),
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
      byDescription("owner@example.com resetou o 2FA de alvo@example.com"),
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
      byDescription("owner@example.com alterou as configurações da loja"),
    ).toBeInTheDocument();
  });

  it("mostra a data e a hora de cada evento em mono, no formato do protótipo", () => {
    const { container } = render(<ActivityFeed activity={activity()} />);

    const time = container.querySelector("time");
    expect(time).toHaveAttribute("datetime", "2026-11-22T10:00:00Z");
    expect(time?.textContent).toMatch(/ · \d{2}:\d{2}$/);
  });

  it("destaca o e-mail que abre a frase do evento", () => {
    const { container } = render(<ActivityFeed activity={activity()} />);

    expect(container.querySelector("li b")).toHaveTextContent(
      "admin@example.com",
    );
  });

  it("com uma página só não mostra a paginação", () => {
    render(<ActivityFeed activity={activity({ total_pages: 1 })} />);

    expect(
      screen.queryByRole("button", { name: "Próxima" }),
    ).not.toBeInTheDocument();
  });

  it("com várias páginas mostra a paginação e recarrega a próxima página", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity({ page: 1, total_pages: 3 })} />);

    expect(screen.getByText("Página 1 de 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Anterior" })).toBeDisabled();

    await user.click(screen.getByRole("button", { name: "Próxima" }));

    expect(routerReloadMock).toHaveBeenCalledWith(
      expect.objectContaining({
        only: ["activity"],
        data: expect.objectContaining({ activity_page: 2 }) as Record<
          string,
          unknown
        >,
      }),
    );
  });

  it("a página anterior volta uma página", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity({ page: 3, total_pages: 3 })} />);

    expect(screen.getByRole("button", { name: "Próxima" })).toBeDisabled();

    await user.click(screen.getByRole("button", { name: "Anterior" }));

    expect(routerReloadMock).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ activity_page: 2 }) as Record<
          string,
          unknown
        >,
      }),
    );
  });

  it("trocar de página mantém os filtros, e mudar um filtro volta à página 1", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity({ page: 2, total_pages: 3 })} />);

    await user.click(screen.getByRole("button", { name: "Filtros" }));
    await user.click(screen.getByRole("button", { name: "Hoje" }));
    expect(lastReloadPage()).toBe(1);

    await user.keyboard("{Escape}");
    await user.click(screen.getByRole("button", { name: "Próxima" }));

    expect(lastReloadPage()).toBe(3);
    expect(localTime(lastReloadData().activity_from)).toBe("00:00");
  });

  async function openFilters(user: ReturnType<typeof userEvent.setup>) {
    await user.click(screen.getByRole("button", { name: "Filtros" }));
  }

  async function openTypeSelect(user: ReturnType<typeof userEvent.setup>) {
    await openFilters(user);
    await user.click(
      screen.getByRole("button", { name: "Tipo de evento: Todos os tipos" }),
    );
  }

  function lastReloadData(): Record<string, unknown> {
    const [call] = routerReloadMock.mock.calls[
      routerReloadMock.mock.calls.length - 1
    ] as [{ data: Record<string, unknown> }];
    return call.data;
  }

  function lastReloadPage(): unknown {
    return lastReloadData().activity_page;
  }

  function localTime(timestamp: unknown): string {
    const date = new Date(timestamp as string);
    const pad = (value: number) => String(value).padStart(2, "0");
    return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  function localDay(timestamp: unknown): string {
    const date = new Date(timestamp as string);
    const pad = (value: number) => String(value).padStart(2, "0");
    return `${String(date.getFullYear())}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  it("abre o popover com os quatro períodos, as datas e o tipo de evento", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);

    for (const name of ["Hoje", "Ontem", "1 semana", "1 mês"]) {
      expect(screen.getByRole("button", { name })).toHaveAttribute(
        "aria-pressed",
        "false",
      );
    }
    expect(
      screen.getByRole("button", { name: "De: dd/mm/aaaa" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Até: dd/mm/aaaa" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Tipo de evento: Todos os tipos" }),
    ).toBeInTheDocument();
  });

  it("o tipo é um campo de seleção múltipla com busca", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openTypeSelect(user);
    await user.type(
      screen.getByPlaceholderText("Buscar tipo..."),
      "desbloqueada",
    );

    expect(
      screen.getByRole("checkbox", { name: "Conta desbloqueada" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("checkbox", { name: "Conta bloqueada" }),
    ).not.toBeInTheDocument();
  });

  it("marcar um tipo recarrega só a prop activity filtrando por ele", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openTypeSelect(user);
    await user.click(screen.getByRole("checkbox", { name: "Conta bloqueada" }));

    expect(routerReloadMock).toHaveBeenCalledWith(
      expect.objectContaining({
        only: ["activity"],
        data: expect.objectContaining({
          activity_event_types: "account_locked",
        }) as Record<string, unknown>,
      }),
    );
  });

  it("sem nenhum tipo marcado não filtra por tipo (todos os tipos)", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openTypeSelect(user);
    await user.click(screen.getByRole("checkbox", { name: "Conta bloqueada" }));
    await user.click(screen.getByRole("checkbox", { name: "Conta bloqueada" }));

    expect(lastReloadData().activity_event_types).toBeUndefined();
  });

  it("Hoje filtra o dia de hoje inteiro e marca o botão", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);
    await user.click(screen.getByRole("button", { name: "Hoje" }));

    expect(localTime(lastReloadData().activity_from)).toBe("00:00");
    expect(localTime(lastReloadData().activity_to)).toBe("23:59");
    expect(localDay(lastReloadData().activity_from)).toBe(
      localDay(lastReloadData().activity_to),
    );
    expect(screen.getByRole("button", { name: "Hoje" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("1 semana cobre 7 dias e 1 mês cobre de um mês atrás até hoje", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);
    await user.click(screen.getByRole("button", { name: "1 semana" }));
    const weekDays =
      (new Date(lastReloadData().activity_to as string).getTime() -
        new Date(lastReloadData().activity_from as string).getTime()) /
      86_400_000;
    expect(Math.round(weekDays)).toBe(7);

    await user.click(screen.getByRole("button", { name: "1 mês" }));
    const monthDays =
      (new Date(lastReloadData().activity_to as string).getTime() -
        new Date(lastReloadData().activity_from as string).getTime()) /
      86_400_000;
    expect(Math.round(monthDays)).toBeGreaterThanOrEqual(28);
    expect(screen.getByRole("button", { name: "1 mês" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: "1 semana" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("clicar de novo no período marcado tira o filtro de data", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);
    await user.click(screen.getByRole("button", { name: "Ontem" }));
    await user.click(screen.getByRole("button", { name: "Ontem" }));

    expect(lastReloadData().activity_from).toBe("");
    expect(lastReloadData().activity_to).toBe("");
  });

  function currentMonthDay(dayOfMonth: number): string {
    const now = new Date();
    const pad = (value: number) => String(value).padStart(2, "0");
    return `${String(now.getFullYear())}-${pad(now.getMonth() + 1)}-${pad(dayOfMonth)}`;
  }

  async function pickDate(
    user: ReturnType<typeof userEvent.setup>,
    fieldName: RegExp,
    iso: string,
  ) {
    await user.click(screen.getByRole("button", { name: fieldName }));
    const button = document.querySelector<HTMLButtonElement>(
      `td[data-day="${iso}"] button`,
    );
    if (!button) throw new Error(`dia ${iso} não está no calendário`);
    await user.click(button);
    await waitFor(() => {
      expect(document.querySelector("td[data-day]")).toBeNull();
    });
  }

  it("as datas abrem o calendário do painel, não o seletor nativo do navegador", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);

    expect(document.querySelector('input[type="date"]')).toBeNull();

    await user.click(screen.getByRole("button", { name: /^De:/ }));

    expect(document.querySelector("td[data-day]")).not.toBeNull();
  });

  it("datas escolhidas viram um período personalizado, do começo ao fim dos dias", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);
    await pickDate(user, /^De:/, currentMonthDay(10));
    await pickDate(user, /^Até:/, currentMonthDay(12));

    expect(localDay(lastReloadData().activity_from)).toBe(currentMonthDay(10));
    expect(localTime(lastReloadData().activity_from)).toBe("00:00");
    expect(localDay(lastReloadData().activity_to)).toBe(currentMonthDay(12));
    expect(localTime(lastReloadData().activity_to)).toBe("23:59");
  });

  it("escolher uma data desmarca o período já selecionado", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);
    await user.click(screen.getByRole("button", { name: "Hoje" }));
    expect(screen.getByRole("button", { name: "Hoje" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await pickDate(user, /^De:/, currentMonthDay(10));

    expect(screen.getByRole("button", { name: "Hoje" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("escolher um período pronto limpa as datas personalizadas", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);
    await pickDate(user, /^De:/, currentMonthDay(10));
    await user.click(screen.getByRole("button", { name: "Hoje" }));

    expect(
      screen.getByRole("button", { name: "De: dd/mm/aaaa" }),
    ).toBeInTheDocument();
  });

  it("o chip conta o período como um filtro e cada tipo marcado", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    const trigger = screen.getByRole("button", { name: /Filtros/ });
    expect(within(trigger).queryByText("1")).not.toBeInTheDocument();

    await openFilters(user);
    await user.click(screen.getByRole("button", { name: "1 semana" }));
    expect(within(trigger).getByText("1")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Tipo de evento: Todos os tipos" }),
    );
    await user.click(screen.getByRole("checkbox", { name: "Conta bloqueada" }));
    expect(within(trigger).getByText("2")).toBeInTheDocument();
  });

  it("Limpar zera período, datas e tipos", async () => {
    const user = userEvent.setup();
    render(<ActivityFeed activity={activity()} />);

    await openFilters(user);
    await user.click(screen.getByRole("button", { name: "Hoje" }));
    await user.click(screen.getByRole("button", { name: "Limpar" }));

    expect(screen.getByRole("button", { name: "Hoje" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    expect(lastReloadData().activity_event_types).toBeUndefined();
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
    await user.click(screen.getByRole("button", { name: "Ontem" }));
    await user.keyboard("{Escape}");

    expect(
      screen.getByText("Nenhuma atividade com esses filtros"),
    ).toBeInTheDocument();

    routerReloadMock.mockClear();
    await user.click(screen.getByRole("button", { name: "Limpar filtros" }));

    expect(lastReloadData().activity_event_types).toBeUndefined();
  });
});
