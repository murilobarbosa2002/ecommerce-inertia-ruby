import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import useDraftAutosave, {
  DRAFT_AUTOSAVE_DELAY_MS,
  DRAFT_FIELDS,
  mergeDraftValues,
  pickDraftValues,
} from "@/pages/Admin/Admins/useDraftAutosave";
import { type AdminDraft } from "@/pages/Admin/Admins/types";
import { admin_admin_draft_path, admin_admin_drafts_path } from "@/routes";

const { routerPostMock, routerPatchMock } = vi.hoisted(() => ({
  routerPostMock: vi.fn(),
  routerPatchMock: vi.fn(),
}));

vi.mock("@inertiajs/react", () => ({
  router: { post: routerPostMock, patch: routerPatchMock },
}));

const values = {
  first_name: "Ana",
  last_name: "Dona",
  email_address: "ana@example.com",
  phone: "",
  role_id: "2",
  change_reason: "",
};

const draft: AdminDraft = {
  id: 5,
  kind: "new",
  admin_id: null,
  first_name: "Ana",
  last_name: null,
  email_address: null,
  phone: null,
  role_id: null,
  change_reason: null,
  author_name: null,
  updated_at: new Date().toISOString(),
};

describe("pickDraftValues", () => {
  it("fica só com os campos do rascunho: a senha nunca entra", () => {
    const picked = pickDraftValues({
      ...values,
      password: "segredo",
      password_confirmation: "segredo",
    });

    expect(Object.keys(picked).sort()).toEqual([...DRAFT_FIELDS].sort());
    expect(JSON.stringify(picked)).not.toContain("segredo");
  });

  it("valor que não é texto vira string vazia", () => {
    expect(pickDraftValues({ first_name: undefined }).first_name).toBe("");
  });
});

describe("useDraftAutosave", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    routerPostMock.mockReset();
    routerPatchMock.mockReset();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("não grava nada enquanto o formulário não foi alterado", () => {
    renderHook(() => useDraftAutosave({ values, dirty: false, draft: null }));
    vi.advanceTimersByTime(DRAFT_AUTOSAVE_DELAY_MS * 2);

    expect(routerPostMock).not.toHaveBeenCalled();
  });

  it("só grava depois da pausa na digitação, uma vez só", () => {
    const { rerender } = renderHook(
      ({ current }) =>
        useDraftAutosave({ values: current, dirty: true, draft: null }),
      { initialProps: { current: values } },
    );

    vi.advanceTimersByTime(DRAFT_AUTOSAVE_DELAY_MS - 100);
    rerender({ current: { ...values, first_name: "Ana M" } });
    vi.advanceTimersByTime(DRAFT_AUTOSAVE_DELAY_MS - 100);
    expect(routerPostMock).not.toHaveBeenCalled();

    vi.advanceTimersByTime(200);
    expect(routerPostMock).toHaveBeenCalledTimes(1);
    expect(routerPostMock).toHaveBeenCalledWith(
      admin_admin_drafts_path(),
      { ...values, first_name: "Ana M" },
      expect.objectContaining({ only: ["draft"], preserveState: true }),
    );
  });

  it("sem rascunho cria (POST); com rascunho atualiza (PATCH)", () => {
    renderHook(() => useDraftAutosave({ values, dirty: true, draft }));
    vi.advanceTimersByTime(DRAFT_AUTOSAVE_DELAY_MS);

    expect(routerPatchMock).toHaveBeenCalledWith(
      admin_admin_draft_path(5),
      values,
      expect.anything(),
    );
    expect(routerPostMock).not.toHaveBeenCalled();
  });

  it("na edição de um admin, o POST leva admin_id", () => {
    renderHook(() =>
      useDraftAutosave({ values, dirty: true, draft: null, adminId: 7 }),
    );
    vi.advanceTimersByTime(DRAFT_AUTOSAVE_DELAY_MS);

    expect(routerPostMock).toHaveBeenCalledWith(
      admin_admin_drafts_path(),
      { ...values, admin_id: 7 },
      expect.anything(),
    );
  });

  it("mostra saving ao gravar e saved quando o servidor confirma", () => {
    const { result } = renderHook(() =>
      useDraftAutosave({ values, dirty: true, draft: null }),
    );
    expect(result.current.status).toBe("idle");

    act(() => {
      vi.advanceTimersByTime(DRAFT_AUTOSAVE_DELAY_MS);
    });
    expect(result.current.status).toBe("saving");

    const options = routerPostMock.mock.calls[0][2] as {
      onSuccess: () => void;
    };
    act(() => {
      options.onSuccess();
    });
    expect(result.current.status).toBe("saved");
  });

  it("conteúdo igual ao que o servidor já tem (baseline) não é regravado", () => {
    renderHook(() =>
      useDraftAutosave({ values, dirty: true, draft, baseline: values }),
    );
    vi.advanceTimersByTime(DRAFT_AUTOSAVE_DELAY_MS * 2);

    expect(routerPatchMock).not.toHaveBeenCalled();
    expect(routerPostMock).not.toHaveBeenCalled();
  });

  it("mergeDraftValues aplica o rascunho por cima do padrão, sem apagar o que ele não tem", () => {
    const merged = mergeDraftValues(
      { ...values, last_name: "Salvo" },
      { ...draft, first_name: "Do rascunho", role_id: 9 },
    );

    expect(merged.first_name).toBe("Do rascunho");
    expect(merged.role_id).toBe("9");
    expect(merged.last_name).toBe("Salvo");
  });

  it("não regrava o mesmo conteúdo", () => {
    const { rerender } = renderHook(() =>
      useDraftAutosave({ values, dirty: true, draft: null }),
    );
    vi.advanceTimersByTime(DRAFT_AUTOSAVE_DELAY_MS);
    rerender();
    vi.advanceTimersByTime(DRAFT_AUTOSAVE_DELAY_MS);

    expect(routerPostMock).toHaveBeenCalledTimes(1);
  });
});
