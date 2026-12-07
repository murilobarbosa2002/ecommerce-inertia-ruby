import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import AdminsEdit from "@/pages/Admin/Admins/Edit";
import AdminsNew from "@/pages/Admin/Admins/New";
import { type AdminDraft } from "@/pages/Admin/Admins/types";
import { DRAFT_AUTOSAVE_DELAY_MS } from "@/pages/Admin/Admins/useDraftAutosave";
import { admin_admin_draft_path, admin_admins_path } from "@/routes";

const { routerPostMock, routerPatchMock, routerDeleteMock } = vi.hoisted(
  () => ({
    routerPostMock: vi.fn(),
    routerPatchMock: vi.fn(),
    routerDeleteMock: vi.fn(),
  }),
);

vi.mock("@inertiajs/react", () => ({
  Head: () => null,
  Link: "a",
  router: {
    post: routerPostMock,
    patch: routerPatchMock,
    delete: routerDeleteMock,
  },
  usePage: () => ({
    props: {
      current_admin_permissions: ["manage_admins"],
      current_admin_two_factor_enabled: true,
      current_admin_id: 999,
    },
    component: "test",
  }),
}));

const roles = [
  { id: 1, name: "owner" },
  { id: 2, name: "suporte" },
];

const admin = {
  id: 7,
  email_address: "editar@example.com",
  first_name: "Carla",
  last_name: "Editada",
  phone: null,
  role_id: 1,
  two_factor_enabled: true,
  is_self: false,
  last_owner: false,
};

function makeDraft(overrides: Partial<AdminDraft> = {}): AdminDraft {
  return {
    id: 5,
    kind: "new",
    admin_id: null,
    first_name: "Rascunho",
    last_name: "Salvo",
    email_address: "rascunho@example.com",
    phone: null,
    role_id: 2,
    change_reason: null,
    author_name: "Ana Dona",
    updated_at: new Date().toISOString(),
    ...overrides,
  };
}

describe("rascunho em Novo admin", () => {
  beforeEach(() => {
    routerPostMock.mockReset();
    routerPatchMock.mockReset();
    routerDeleteMock.mockReset();
  });

  it("sem rascunho não mostra o selo nem grava nada sozinho", () => {
    vi.useFakeTimers();
    render(<AdminsNew roles={roles} draft={null} />);
    vi.advanceTimersByTime(DRAFT_AUTOSAVE_DELAY_MS * 2);
    vi.useRealTimers();

    expect(screen.queryByText("Rascunho")).toBeNull();
    expect(routerPostMock).not.toHaveBeenCalled();
  });

  it("com rascunho, preenche os campos e mostra o selo Rascunho", async () => {
    render(<AdminsNew roles={roles} draft={makeDraft()} />);

    await waitFor(() => {
      expect(screen.getByLabelText("Nome")).toHaveValue("Rascunho");
    });
    expect(screen.getByLabelText("Sobrenome")).toHaveValue("Salvo");
    expect(screen.getByLabelText("E-mail")).toHaveValue("rascunho@example.com");
    expect(screen.getAllByText("Rascunho").length).toBeGreaterThan(0);
  });

  it("digitar e parar grava o rascunho sozinho, sem a senha", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTime.bind(vi),
    });
    render(<AdminsNew roles={roles} draft={null} />);

    await user.type(screen.getByLabelText("Nome"), "Ana");
    await user.type(screen.getByLabelText("Senha"), "SenhaSecreta123!");
    await act(async () => {
      await vi.advanceTimersByTimeAsync(DRAFT_AUTOSAVE_DELAY_MS + 50);
    });
    vi.useRealTimers();

    expect(routerPostMock).toHaveBeenCalledTimes(1);
    const body = routerPostMock.mock.calls[0][1] as Record<string, string>;
    expect(body.first_name).toBe("Ana");
    expect(JSON.stringify(body)).not.toContain("SenhaSecreta123!");
  });

  it("Descartar apaga o rascunho no servidor", async () => {
    const user = userEvent.setup();
    render(<AdminsNew roles={roles} draft={makeDraft()} />);
    await waitFor(() => {
      expect(screen.getByLabelText("Nome")).toHaveValue("Rascunho");
    });

    await user.click(screen.getByRole("button", { name: "Limpar" }));

    expect(routerDeleteMock).toHaveBeenCalledWith(
      admin_admin_draft_path(5),
      expect.anything(),
    );
  });

  it("criar o admin manda o draft_id para o servidor publicar o rascunho", async () => {
    const user = userEvent.setup();
    render(<AdminsNew roles={roles} draft={makeDraft()} />);
    await waitFor(() => {
      expect(screen.getByLabelText("Nome")).toHaveValue("Rascunho");
    });
    await user.click(screen.getByRole("button", { name: "Gerar senha" }));
    await user.type(
      screen.getByLabelText("Motivo da criação"),
      "Contratação nova",
    );
    await user.click(screen.getByRole("button", { name: "Criar admin" }));

    await waitFor(() => {
      expect(routerPostMock).toHaveBeenCalledWith(
        admin_admins_path(),
        expect.objectContaining({ draft_id: 5 }),
      );
    });
  });
});

describe("rascunho em Editar admin", () => {
  beforeEach(() => {
    routerPostMock.mockReset();
    routerPatchMock.mockReset();
    routerDeleteMock.mockReset();
  });

  it("sem rascunho não mostra o aviso", () => {
    render(<AdminsEdit admin={admin} roles={roles} draft={null} />);

    expect(screen.queryByText("Rascunho não salvo")).toBeNull();
  });

  it("com rascunho, abre com o rascunho e avisa de quem é", async () => {
    render(
      <AdminsEdit
        admin={admin}
        roles={roles}
        draft={makeDraft({
          kind: "edit",
          admin_id: 7,
          first_name: "Carla Rascunho",
        })}
      />,
    );

    await waitFor(() => {
      expect(screen.getByLabelText("Nome")).toHaveValue("Carla Rascunho");
    });
    const banner = screen
      .getByText("Rascunho não salvo")
      .closest("[data-draft-banner]");
    expect(banner).not.toBeNull();
    expect(
      within(banner as HTMLElement).getByText(/Ana Dona/),
    ).toBeInTheDocument();
  });

  it("abrir um rascunho não o regrava sozinho (nada mudou desde a última gravação)", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    render(
      <AdminsEdit
        admin={admin}
        roles={roles}
        draft={makeDraft({
          kind: "edit",
          admin_id: 7,
          first_name: "Carla Rascunho",
        })}
      />,
    );
    await waitFor(() => {
      expect(screen.getByLabelText("Nome")).toHaveValue("Carla Rascunho");
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(DRAFT_AUTOSAVE_DELAY_MS * 2);
    });
    vi.useRealTimers();

    expect(routerPatchMock).not.toHaveBeenCalled();
    expect(routerPostMock).not.toHaveBeenCalled();
  });

  it("um rascunho que chega depois de aberto (resposta do autosave) não desfaz o Descartar", async () => {
    const { rerender } = render(
      <AdminsEdit admin={admin} roles={roles} draft={null} />,
    );
    const user = userEvent.setup();
    await user.clear(screen.getByLabelText("Nome"));
    await user.type(screen.getByLabelText("Nome"), "Carolina");
    await user.click(screen.getByRole("button", { name: "Descartar" }));
    await waitFor(() => {
      expect(screen.getByLabelText("Nome")).toHaveValue("Carla");
    });

    rerender(
      <AdminsEdit
        admin={admin}
        roles={roles}
        draft={makeDraft({
          kind: "edit",
          admin_id: 7,
          first_name: "Carolina",
        })}
      />,
    );

    await waitFor(() => {
      expect(screen.getByLabelText("Nome")).toHaveValue("Carla");
    });
  });

  it("Descartar rascunho volta aos dados salvos e apaga o rascunho", async () => {
    const user = userEvent.setup();
    render(
      <AdminsEdit
        admin={admin}
        roles={roles}
        draft={makeDraft({
          kind: "edit",
          admin_id: 7,
          first_name: "Carla Rascunho",
        })}
      />,
    );
    await waitFor(() => {
      expect(screen.getByLabelText("Nome")).toHaveValue("Carla Rascunho");
    });

    await user.click(
      screen.getByRole("button", { name: "Descartar rascunho" }),
    );

    expect(routerDeleteMock).toHaveBeenCalledWith(
      admin_admin_draft_path(5),
      expect.anything(),
    );
    await waitFor(() => {
      expect(screen.getByLabelText("Nome")).toHaveValue("Carla");
    });
  });

  it("alterar um campo grava o rascunho com admin_id", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTime.bind(vi),
    });
    render(<AdminsEdit admin={admin} roles={roles} draft={null} />);

    await user.type(screen.getByLabelText("Nome"), "X");
    await act(async () => {
      await vi.advanceTimersByTimeAsync(DRAFT_AUTOSAVE_DELAY_MS + 50);
    });
    vi.useRealTimers();

    expect(routerPostMock).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ admin_id: 7, first_name: "CarlaX" }),
      expect.anything(),
    );
  });
});
