import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DRAFT_AUTOSAVE_DELAY_MS } from "@/hooks/useDraftAutosave";
import RolesIndex from "@/pages/Admin/Roles/Index";
import {
  type OpenRole,
  type RoleDraft,
  type RolesIndexProps,
} from "@/pages/Admin/Roles/Index.types";
import {
  admin_role_draft_path,
  admin_role_drafts_path,
  admin_roles_path,
} from "@/routes";

const { reloadMock, postMock, patchMock, deleteMock, onMock } = vi.hoisted(
  () => ({
    onMock: vi.fn(() => () => undefined),
    reloadMock: vi.fn(),
    postMock: vi.fn(),
    patchMock: vi.fn(),
    deleteMock: vi.fn(),
  }),
);

vi.mock("@inertiajs/react", () => ({
  Head: () => null,
  Link: "a",
  router: {
    reload: reloadMock,
    post: postMock,
    patch: patchMock,
    delete: deleteMock,
    on: onMock,
  },
  usePage: () => ({
    props: {
      current_admin_permissions: ["manage_roles"],
      current_admin_two_factor_enabled: true,
      keyboard_shortcuts: null,
    },
    component: "test",
  }),
}));

const permissions = [
  { id: 1, key: "manage_admins", description: "Criar e editar admins" },
  { id: 2, key: "manage_roles", description: "Gerenciar papéis" },
];

const suporte: OpenRole = {
  id: 2,
  name: "suporte",
  permission_ids: [1],
  permission_keys: ["manage_admins"],
  admins_count: 0,
  immutable: false,
  admins: [],
};

function makeDraft(overrides: Partial<RoleDraft> = {}): RoleDraft {
  return {
    id: 5,
    kind: "new",
    role_id: null,
    role_name: null,
    name: "gerente",
    permission_ids: [2],
    change_reason: null,
    author_name: "Ana Dona",
    updated_at: new Date().toISOString(),
    ...overrides,
  };
}

const baseProps: RolesIndexProps = {
  roles: {
    kind: "roles",
    records: [
      {
        id: 2,
        name: "suporte",
        permission_ids: [1],
        permission_keys: ["manage_admins"],
        admins_count: 0,
        immutable: false,
        has_draft: false,
      },
    ],
    page: 1,
    total_pages: 1,
    total_count: 1,
  },
  counts: { roles: 1, permissions: 2, drafts: 0 },
  permissions,
  creating: false,
  open_role: null,
  draft: null,
};

function renderIndex(overrides: Partial<RolesIndexProps> = {}) {
  return render(<RolesIndex {...baseProps} {...overrides} />);
}

describe("rascunhos de papel", () => {
  const originalMatchMedia = window.matchMedia.bind(window);

  beforeEach(() => {
    reloadMock.mockReset();
    postMock.mockReset();
    patchMock.mockReset();
    deleteMock.mockReset();
    onMock.mockClear();
    window.matchMedia = ((query: string) => ({
      matches: true,
      media: query,
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => false,
    })) as unknown as typeof window.matchMedia;
  });

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
    vi.useRealTimers();
  });

  describe("no editor de papel novo", () => {
    it("sem rascunho não mostra o aviso nem grava nada sozinho", () => {
      vi.useFakeTimers();
      renderIndex({ creating: true });
      vi.advanceTimersByTime(DRAFT_AUTOSAVE_DELAY_MS * 2);

      expect(screen.queryByText("Rascunho não salvo")).toBeNull();
      expect(postMock).not.toHaveBeenCalled();
    });

    it("com rascunho, preenche nome e permissões e avisa de quem é", async () => {
      renderIndex({ creating: true, draft: makeDraft() });

      await waitFor(() => {
        expect(screen.getByLabelText("Nome")).toHaveValue("gerente");
      });
      expect(
        screen.getByRole("switch", { name: "manage_roles" }),
      ).toBeChecked();
      const banner = screen
        .getByText("Rascunho não salvo")
        .closest("[data-draft-banner]");
      expect(
        within(banner as HTMLElement).getByText(/Ana Dona/),
      ).toBeInTheDocument();
    });

    it("digitar e parar grava o rascunho sozinho", async () => {
      vi.useFakeTimers({ shouldAdvanceTime: true });
      const user = userEvent.setup({
        advanceTimers: vi.advanceTimersByTime.bind(vi),
      });
      renderIndex({ creating: true });

      await user.type(screen.getByLabelText("Nome"), "gerente");
      await user.click(screen.getByRole("switch", { name: "manage_admins" }));
      await act(async () => {
        await vi.advanceTimersByTimeAsync(DRAFT_AUTOSAVE_DELAY_MS + 50);
      });

      expect(postMock).toHaveBeenCalledTimes(1);
      expect(postMock).toHaveBeenCalledWith(
        admin_role_drafts_path(),
        { name: "gerente", permission_ids: [1], change_reason: "" },
        expect.anything(),
      );
    });

    it("abrir um rascunho não o regrava sozinho", async () => {
      vi.useFakeTimers({ shouldAdvanceTime: true });
      renderIndex({ creating: true, draft: makeDraft() });
      await waitFor(() => {
        expect(screen.getByLabelText("Nome")).toHaveValue("gerente");
      });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(DRAFT_AUTOSAVE_DELAY_MS * 2);
      });

      expect(patchMock).not.toHaveBeenCalled();
      expect(postMock).not.toHaveBeenCalled();
    });

    it("Descartar rascunho apaga no servidor e limpa o editor", async () => {
      const user = userEvent.setup();
      renderIndex({ creating: true, draft: makeDraft() });
      await waitFor(() => {
        expect(screen.getByLabelText("Nome")).toHaveValue("gerente");
      });

      await user.click(
        screen.getByRole("button", { name: "Descartar rascunho" }),
      );

      expect(deleteMock).toHaveBeenCalledWith(
        admin_role_draft_path(5),
        expect.anything(),
      );
      await waitFor(() => {
        expect(screen.getByLabelText("Nome")).toHaveValue("");
      });
    });

    it("criar o papel manda o draft_id para o servidor publicar o rascunho", async () => {
      const user = userEvent.setup();
      renderIndex({ creating: true, draft: makeDraft() });
      await waitFor(() => {
        expect(screen.getByLabelText("Nome")).toHaveValue("gerente");
      });
      await user.type(screen.getByLabelText("Motivo da criação"), "Time novo");
      await user.click(screen.getByRole("button", { name: "Criar papel" }));

      await waitFor(() => {
        expect(postMock).toHaveBeenCalledWith(
          admin_roles_path(),
          expect.objectContaining({ draft_id: 5, name: "gerente" }),
          expect.anything(),
        );
      });
    });
  });

  describe("no editor de papel existente", () => {
    const editDraft = makeDraft({
      kind: "edit",
      role_id: 2,
      role_name: "suporte",
      name: "suporte-2",
      permission_ids: [1, 2],
    });

    it("abre com o rascunho aplicado por cima do papel salvo", async () => {
      renderIndex({ open_role: suporte, draft: editDraft });

      await waitFor(() => {
        expect(screen.getByLabelText("Nome")).toHaveValue("suporte-2");
      });
      expect(
        screen.getByRole("switch", { name: "manage_roles" }),
      ).toBeChecked();
    });

    it("alterar um campo grava o rascunho com role_id", async () => {
      vi.useFakeTimers({ shouldAdvanceTime: true });
      const user = userEvent.setup({
        advanceTimers: vi.advanceTimersByTime.bind(vi),
      });
      renderIndex({ open_role: suporte });

      await user.type(screen.getByLabelText("Nome"), "X");
      await act(async () => {
        await vi.advanceTimersByTimeAsync(DRAFT_AUTOSAVE_DELAY_MS + 50);
      });

      expect(postMock).toHaveBeenCalledWith(
        admin_role_drafts_path(),
        expect.objectContaining({ role_id: 2, name: "suporteX" }),
        expect.anything(),
      );
    });

    it("um rascunho que chega depois de aberto (resposta do autosave) não desfaz o Descartar", async () => {
      const { rerender } = renderIndex({ open_role: suporte });
      const user = userEvent.setup();
      await user.type(screen.getByLabelText("Nome"), "-novo");
      await user.click(screen.getByRole("button", { name: "Descartar" }));
      await waitFor(() => {
        expect(screen.getByLabelText("Nome")).toHaveValue("suporte");
      });

      rerender(
        <RolesIndex
          {...baseProps}
          open_role={suporte}
          draft={makeDraft({
            kind: "edit",
            role_id: 2,
            name: "suporte-novo",
            permission_ids: null,
          })}
        />,
      );

      await waitFor(() => {
        expect(screen.getByLabelText("Nome")).toHaveValue("suporte");
      });
    });

    it("o owner (somente leitura) nunca mostra rascunho", () => {
      renderIndex({
        open_role: { ...suporte, name: "owner", immutable: true },
        draft: null,
      });

      expect(screen.queryByText("Rascunho não salvo")).toBeNull();
    });
  });

  describe("aviso de sair com alterações não salvas", () => {
    type BeforeListener = () => boolean;

    function lastBeforeListener(): BeforeListener {
      const calls = onMock.mock.calls as unknown as [string, BeforeListener][];
      const call = calls.filter(([event]) => event === "before").pop();
      if (!call) throw new Error("nenhum listener before registrado");
      return call[1];
    }

    it("a gravação do próprio rascunho não dispara a pergunta", async () => {
      vi.useFakeTimers({ shouldAdvanceTime: true });
      const user = userEvent.setup({
        advanceTimers: vi.advanceTimersByTime.bind(vi),
      });
      const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
      let allowed: boolean | null = null;
      postMock.mockImplementation(() => {
        allowed = lastBeforeListener()();
      });
      renderIndex({ creating: true });

      await user.type(screen.getByLabelText("Nome"), "gerente");
      await act(async () => {
        await vi.advanceTimersByTimeAsync(DRAFT_AUTOSAVE_DELAY_MS + 50);
      });

      expect(allowed).toBe(true);
      expect(confirm).not.toHaveBeenCalled();
      confirm.mockRestore();
    });

    it("Descartar rascunho não dispara a pergunta", async () => {
      const user = userEvent.setup();
      const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
      let allowed: boolean | null = null;
      deleteMock.mockImplementation(() => {
        allowed = lastBeforeListener()();
      });
      renderIndex({ creating: true, draft: makeDraft() });
      await waitFor(() => {
        expect(screen.getByLabelText("Nome")).toHaveValue("gerente");
      });

      await user.click(
        screen.getByRole("button", { name: "Descartar rascunho" }),
      );

      expect(allowed).toBe(true);
      expect(confirm).not.toHaveBeenCalled();
      confirm.mockRestore();
    });
  });

  describe("na lista", () => {
    it("o papel com rascunho ganha o selo Rascunho", () => {
      renderIndex({
        roles: {
          ...baseProps.roles,
          kind: "roles",
          records: [
            {
              id: 2,
              name: "suporte",
              permission_ids: [1],
              permission_keys: ["manage_admins"],
              admins_count: 0,
              immutable: false,
              has_draft: true,
            },
          ],
        },
      });

      const item = screen.getByRole("button", { name: /suporte/ });
      expect(within(item).getByText("Rascunho")).toBeInTheDocument();
    });

    it("as abas mostram a contagem e Rascunhos pede a aba ao servidor", async () => {
      const user = userEvent.setup();
      renderIndex({ counts: { roles: 1, permissions: 2, drafts: 3 } });

      await user.click(screen.getByRole("tab", { name: /Rascunhos/ }));

      expect(screen.getByRole("tab", { name: /Rascunhos/ })).toHaveTextContent(
        "3",
      );
      expect(reloadMock).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            roles_status: "draft",
            roles_open: "",
            roles_page: 1,
          }) as unknown,
        }),
      );
    });
  });

  describe("aba Rascunhos", () => {
    const drafts: RolesIndexProps["roles"] = {
      kind: "drafts",
      records: [
        makeDraft(),
        makeDraft({
          id: 6,
          kind: "edit",
          role_id: 2,
          role_name: "suporte",
          name: null,
        }),
      ],
      page: 1,
      total_pages: 1,
      total_count: 2,
    };

    it("lista os rascunhos com o tipo, o autor e Continuar levando ao editor certo", () => {
      renderIndex({
        roles: drafts,
        counts: { roles: 1, permissions: 2, drafts: 2 },
      });

      const list = within(
        screen.getByRole("list", { name: "Rascunhos de papel" }),
      );
      expect(list.getByText("gerente")).toBeInTheDocument();
      expect(list.getAllByText("Ana Dona", { exact: false }).length).toBe(2);
      const links = list.getAllByRole("link", { name: "Continuar" });
      expect(links[0]).toHaveAttribute(
        "href",
        admin_roles_path({ roles_open: "new", draft: 5 }),
      );
      expect(links[1]).toHaveAttribute(
        "href",
        admin_roles_path({ roles_open: 2 }),
      );
      expect(screen.queryByRole("complementary")).toBeNull();
    });

    it("Descartar pede confirmação e só então apaga", async () => {
      const user = userEvent.setup();
      renderIndex({
        roles: drafts,
        counts: { roles: 1, permissions: 2, drafts: 2 },
      });

      await user.click(screen.getAllByRole("button", { name: "Descartar" })[0]);
      expect(deleteMock).not.toHaveBeenCalled();
      const dialog = await screen.findByRole("alertdialog");
      await user.click(
        within(dialog).getByRole("button", { name: "Descartar" }),
      );

      expect(deleteMock).toHaveBeenCalledWith(
        admin_role_draft_path(5),
        expect.anything(),
      );
    });

    it("sem rascunhos, mostra o estado vazio", () => {
      renderIndex({
        roles: {
          kind: "drafts",
          records: [],
          page: 1,
          total_pages: 1,
          total_count: 0,
        },
      });

      expect(screen.getByText("Nenhum rascunho")).toBeInTheDocument();
    });
  });
});
