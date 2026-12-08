import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { type AuditEntryDetail } from "@/lib/audit-events/auditEvent.types";
import AuditEventsIndex from "@/pages/Admin/AuditEvents/Index";
import { type AuditEventsIndexProps } from "@/pages/Admin/AuditEvents/Index.types";

const { routerReloadMock } = vi.hoisted(() => ({
  routerReloadMock: vi.fn(),
}));

vi.mock("@inertiajs/react", () => ({
  Head: () => null,
  Link: "a",
  router: { reload: routerReloadMock },
  usePage: () => ({
    props: {
      current_admin_permissions: ["view_audit_log"],
      current_admin_two_factor_enabled: true,
    },
    component: "test",
  }),
}));

function setDesktop(matches: boolean) {
  window.matchMedia = ((query: string) => ({
    matches,
    media: query,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}

const baseEntry = {
  source: "event" as const,
  record: null,
  metadata: {},
  admin_email: null,
  performed_by_admin_email: null,
};

const entries = {
  records: [
    {
      ...baseEntry,
      key: "event-1",
      id: 1,
      event_type: "login_succeeded",
      happened_at: "2026-11-24T10:00:00Z",
      admin_email: "ana@example.com",
      performed_by_admin_email: "ana@example.com",
    },
    {
      ...baseEntry,
      key: "change-7",
      id: 7,
      source: "change" as const,
      event_type: "record_updated",
      happened_at: "2026-11-24T11:00:00Z",
      performed_by_admin_email: "owner@example.com",
      record: {
        entity: "role" as const,
        action: "updated" as const,
        label: "Suporte",
        secondary: null,
        change_reason: "Ajuste",
      },
    },
  ],
  page: 1,
  total_pages: 1,
  total_count: 2,
};

const actors = [{ id: 1, email_address: "ana@example.com" }];

const roleDetail: AuditEntryDetail = {
  ...entries.records[1],
  user_agent: null,
  changes: [
    {
      field: "name",
      masked: false,
      change: "changed",
      before: "Suporte",
      after: "Suporte N2",
    },
    {
      field: "phone",
      masked: true,
      change: "changed",
      before: null,
      after: null,
    },
  ],
};

function renderIndex(overrides: Partial<AuditEventsIndexProps> = {}) {
  return render(
    <AuditEventsIndex
      entries={entries}
      actors={actors}
      open_entry={null}
      {...overrides}
    />,
  );
}

describe("Admin/AuditEvents/Index", () => {
  const originalMatchMedia = window.matchMedia.bind(window);

  beforeEach(() => {
    routerReloadMock.mockReset();
    setDesktop(true);
  });

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  it("lista eventos e mudanças de registro na mesma linha do tempo", () => {
    renderIndex();

    expect(screen.getByText("ana@example.com fez login")).toBeInTheDocument();
    expect(screen.getByText("Registro alterado")).toBeInTheDocument();
  });

  it("mostra quantos registros existem no total", () => {
    renderIndex();

    expect(screen.getByText("2 eventos no total")).toBeInTheDocument();
  });

  it("clicar numa linha abre o detalhe pela URL (audit_open)", async () => {
    const user = userEvent.setup();
    renderIndex();

    await user.click(
      screen.getByRole("button", { name: /ana@example.com fez login/ }),
    );

    expect(routerReloadMock).toHaveBeenCalledWith({
      only: ["open_entry"],
      data: { audit_open: "event-1" },
    });
  });

  it("no desktop o detalhe aparece no painel ao lado, com o diff", () => {
    renderIndex({ open_entry: roleDetail });

    const panel = screen.getByRole("complementary", {
      name: "Detalhe do registro",
    });
    expect(within(panel).getByText("Suporte N2")).toBeInTheDocument();
    expect(within(panel).getByText("Ajuste")).toBeInTheDocument();
    expect(
      within(panel).getByText("Alterado (o valor fica oculto)"),
    ).toBeInTheDocument();
  });

  it("sem registro aberto o painel orienta a escolher um", () => {
    renderIndex();

    expect(
      screen.getByText(/Escolha um registro para ver o detalhe/),
    ).toBeInTheDocument();
  });

  it("no celular o detalhe abre num Drawer e fechar limpa audit_open", async () => {
    setDesktop(false);
    const user = userEvent.setup();
    renderIndex({ open_entry: roleDetail });

    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByText("Suporte N2")).toBeInTheDocument();

    await user.keyboard("{Escape}");

    expect(routerReloadMock).toHaveBeenCalledWith({
      only: ["open_entry"],
      data: { audit_open: "" },
    });
  });

  it("busca dispara reload com entries/open_entry e o termo digitado", async () => {
    const user = userEvent.setup();
    renderIndex();

    await user.type(screen.getByPlaceholderText("Buscar por e-mail..."), "ana");

    await waitFor(() => {
      expect(routerReloadMock).toHaveBeenCalledWith(
        expect.objectContaining({
          only: ["entries", "open_entry"],
          data: expect.objectContaining({
            audit_events_search: "ana",
          }) as Record<string, unknown>,
        }),
      );
    });
  });

  it("mostra o EmptyState quando não há registros", () => {
    renderIndex({ entries: { ...entries, records: [], total_count: 0 } });

    expect(
      screen.getByRole("heading", { name: "Nenhum evento encontrado" }),
    ).toBeInTheDocument();
  });
});
