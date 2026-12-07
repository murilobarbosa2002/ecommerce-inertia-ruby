import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import AdminsEdit from "@/pages/Admin/Admins/Edit";
import { admin_admin_path, reset_two_factor_admin_admin_path } from "@/routes";

const { routerPatchMock, routerPostMock, usePageMock } = vi.hoisted(() => ({
  routerPatchMock: vi.fn(),
  routerPostMock: vi.fn(),
  usePageMock: vi.fn<
    () => {
      props: {
        current_admin_permissions: string[];
        current_admin_two_factor_enabled: boolean;
        current_admin_id: number | null;
      };
      component: string;
    }
  >(),
}));

vi.mock("@inertiajs/react", () => ({
  Head: () => null,
  Link: "a",
  router: { patch: routerPatchMock, post: routerPostMock },
  usePage: () => usePageMock(),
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

const defaultPageProps = {
  props: {
    current_admin_permissions: ["manage_admins"],
    current_admin_two_factor_enabled: true,
    current_admin_id: 999,
  },
  component: "test",
};

describe("Admin/Admins/Edit", () => {
  beforeEach(() => {
    routerPatchMock.mockClear();
    routerPostMock.mockClear();
    usePageMock.mockReturnValue(defaultPageProps);
  });

  it("vem preenchido com o nome, e-mail e papel atuais do admin", () => {
    render(<AdminsEdit draft={null} admin={admin} roles={roles} />);

    expect(screen.getByLabelText("Nome")).toHaveValue("Carla");
    expect(screen.getByLabelText("Sobrenome")).toHaveValue("Editada");
    expect(screen.getByLabelText("E-mail")).toHaveValue("editar@example.com");
    expect(screen.getByRole("combobox")).toHaveTextContent("owner");
  });

  it("vem com o celular preenchido quando o admin já tem um salvo", () => {
    render(
      <AdminsEdit
        draft={null}
        admin={{ ...admin, phone: "11988887777" }}
        roles={roles}
      />,
    );

    expect(screen.getByLabelText("Celular (opcional)")).toHaveValue(
      "11988887777",
    );
  });

  it("atualiza o e-mail e o motivo, enviando pro admin correto", async () => {
    const user = userEvent.setup();
    render(<AdminsEdit draft={null} admin={admin} roles={roles} />);

    const emailInput = screen.getByLabelText("E-mail");
    await user.clear(emailInput);
    await user.type(emailInput, "novo-email@example.com");
    await user.type(
      screen.getByLabelText("Motivo da alteração"),
      "Correção de digitação",
    );
    await user.click(screen.getByRole("button", { name: "Salvar alterações" }));

    await waitFor(() => {
      expect(routerPatchMock).toHaveBeenCalledWith(admin_admin_path(admin.id), {
        email_address: "novo-email@example.com",
        first_name: "Carla",
        last_name: "Editada",
        phone: "",
        role_id: "1",
        change_reason: "Correção de digitação",
      });
    });
  });

  it("permite trocar o papel selecionado", async () => {
    const user = userEvent.setup();
    render(<AdminsEdit draft={null} admin={admin} roles={roles} />);

    await user.click(screen.getByRole("combobox"));
    await user.click(await screen.findByRole("option", { name: "suporte" }));
    await user.type(
      screen.getByLabelText("Motivo da alteração"),
      "Mudança de papel",
    );
    await user.click(screen.getByRole("button", { name: "Salvar alterações" }));

    await waitFor(() => {
      expect(routerPatchMock).toHaveBeenCalledWith(admin_admin_path(admin.id), {
        email_address: "editar@example.com",
        first_name: "Carla",
        last_name: "Editada",
        phone: "",
        role_id: "2",
        change_reason: "Mudança de papel",
      });
    });
  });

  it("não envia e mostra erro quando o motivo está vazio", async () => {
    const user = userEvent.setup();
    render(<AdminsEdit draft={null} admin={admin} roles={roles} />);

    await user.type(screen.getByLabelText("Nome"), "x");
    await user.click(screen.getByRole("button", { name: "Salvar alterações" }));

    expect(
      await screen.findByText("Informe o motivo da alteração"),
    ).toBeInTheDocument();
    expect(routerPatchMock).not.toHaveBeenCalled();
  });

  describe("botão de resetar 2FA", () => {
    it("não aparece sem a permissão reset_two_factor", () => {
      render(<AdminsEdit draft={null} admin={admin} roles={roles} />);

      expect(
        screen.queryByRole("button", { name: "Resetar 2FA" }),
      ).not.toBeInTheDocument();
    });

    it("na própria conta fica desabilitado e explica o porquê", () => {
      usePageMock.mockReturnValue({
        ...defaultPageProps,
        props: {
          ...defaultPageProps.props,
          current_admin_permissions: ["manage_admins", "reset_two_factor"],
          current_admin_id: admin.id,
        },
      });

      render(
        <AdminsEdit
          draft={null}
          admin={{ ...admin, is_self: true }}
          roles={roles}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Resetar 2FA" }),
      ).toBeDisabled();
      expect(
        screen.getByText("Você não pode resetar o 2FA da própria conta."),
      ).toBeInTheDocument();
    });

    it("com o 2FA já pendente fica desabilitado e explica o porquê", () => {
      usePageMock.mockReturnValue({
        ...defaultPageProps,
        props: {
          ...defaultPageProps.props,
          current_admin_permissions: ["manage_admins", "reset_two_factor"],
        },
      });

      render(
        <AdminsEdit
          draft={null}
          admin={{ ...admin, two_factor_enabled: false }}
          roles={roles}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Resetar 2FA" }),
      ).toBeDisabled();
      expect(
        screen.getByText("O 2FA desta conta já está pendente."),
      ).toBeInTheDocument();
    });

    it("aparece pra outro admin com a permissão reset_two_factor", () => {
      usePageMock.mockReturnValue({
        ...defaultPageProps,
        props: {
          ...defaultPageProps.props,
          current_admin_permissions: ["manage_admins", "reset_two_factor"],
        },
      });

      render(<AdminsEdit draft={null} admin={admin} roles={roles} />);

      expect(
        screen.getByRole("button", { name: "Resetar 2FA" }),
      ).toBeInTheDocument();
    });

    it("pede confirmação antes de enviar a requisição", async () => {
      const user = userEvent.setup();
      usePageMock.mockReturnValue({
        ...defaultPageProps,
        props: {
          ...defaultPageProps.props,
          current_admin_permissions: ["manage_admins", "reset_two_factor"],
        },
      });

      render(<AdminsEdit draft={null} admin={admin} roles={roles} />);
      await user.click(screen.getByRole("button", { name: "Resetar 2FA" }));

      expect(
        screen.getByRole("heading", { name: "Resetar 2FA desse admin?" }),
      ).toBeInTheDocument();
      expect(routerPostMock).not.toHaveBeenCalled();
    });

    it("envia a requisição quando a confirmação é aceita", async () => {
      const user = userEvent.setup();
      usePageMock.mockReturnValue({
        ...defaultPageProps,
        props: {
          ...defaultPageProps.props,
          current_admin_permissions: ["manage_admins", "reset_two_factor"],
        },
      });

      render(<AdminsEdit draft={null} admin={admin} roles={roles} />);
      await user.click(screen.getByRole("button", { name: "Resetar 2FA" }));

      const dialog = screen.getByRole("alertdialog");
      await user.click(
        within(dialog).getByRole("button", { name: "Resetar 2FA" }),
      );

      expect(routerPostMock).toHaveBeenCalledWith(
        reset_two_factor_admin_admin_path(admin.id),
      );
    });

    it("não envia nada quando a confirmação é cancelada", async () => {
      const user = userEvent.setup();
      usePageMock.mockReturnValue({
        ...defaultPageProps,
        props: {
          ...defaultPageProps.props,
          current_admin_permissions: ["manage_admins", "reset_two_factor"],
        },
      });

      render(<AdminsEdit draft={null} admin={admin} roles={roles} />);
      await user.click(screen.getByRole("button", { name: "Resetar 2FA" }));

      const dialog = screen.getByRole("alertdialog");
      await user.click(
        within(dialog).getByRole("button", { name: "Cancelar" }),
      );

      expect(routerPostMock).not.toHaveBeenCalled();
      await waitFor(() =>
        expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument(),
      );
    });
  });

  describe("excluir admin", () => {
    const withDelete = () => {
      usePageMock.mockReturnValue({
        ...defaultPageProps,
        props: {
          ...defaultPageProps.props,
          current_admin_permissions: ["manage_admins", "delete_admin"],
        },
      });
    };

    it("não aparece sem a permissão delete_admin", () => {
      render(<AdminsEdit draft={null} admin={admin} roles={roles} />);

      expect(
        screen.queryByRole("button", { name: "Excluir" }),
      ).not.toBeInTheDocument();
    });

    it("abre o diálogo que pede senha e motivo", async () => {
      const user = userEvent.setup();
      withDelete();
      render(<AdminsEdit draft={null} admin={admin} roles={roles} />);

      await user.click(screen.getByRole("button", { name: "Excluir" }));

      expect(
        await screen.findByLabelText("Sua senha atual"),
      ).toBeInTheDocument();
    });

    it("na própria conta fica desabilitado e explica o porquê", () => {
      withDelete();
      render(
        <AdminsEdit
          draft={null}
          admin={{ ...admin, is_self: true }}
          roles={roles}
        />,
      );

      expect(screen.getByRole("button", { name: "Excluir" })).toBeDisabled();
      expect(
        screen.getByText("Você não pode excluir a própria conta."),
      ).toBeInTheDocument();
    });

    it("no último owner fica desabilitado e explica o porquê", () => {
      withDelete();
      render(
        <AdminsEdit
          draft={null}
          admin={{ ...admin, last_owner: true }}
          roles={roles}
        />,
      );

      expect(screen.getByRole("button", { name: "Excluir" })).toBeDisabled();
      expect(
        screen.getByText(
          "Este é o último owner: o painel não pode ficar sem uma conta owner.",
        ),
      ).toBeInTheDocument();
    });
  });

  describe("barra de salvar", () => {
    it("começa sem alteração pendente e com o botão desabilitado", () => {
      render(<AdminsEdit draft={null} admin={admin} roles={roles} />);

      expect(
        screen.getByText("Nenhuma alteração pendente"),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Salvar alterações" }),
      ).toBeDisabled();
    });

    it("mostra alterações não salvas e descartar volta ao que estava salvo", async () => {
      const user = userEvent.setup();
      render(<AdminsEdit draft={null} admin={admin} roles={roles} />);

      await user.type(screen.getByLabelText("Nome"), "zzz");

      expect(screen.getByText("Alterações não salvas")).toBeInTheDocument();

      await user.click(screen.getByRole("button", { name: "Descartar" }));

      expect(screen.getByLabelText("Nome")).toHaveValue("Carla");
      expect(
        await screen.findByText("Nenhuma alteração pendente"),
      ).toBeInTheDocument();
    });
  });

  it("mostra o e-mail e a nota da própria conta no cabeçalho", () => {
    render(
      <AdminsEdit
        draft={null}
        admin={{ ...admin, is_self: true }}
        roles={roles}
      />,
    );

    expect(screen.getByText("editar@example.com")).toBeInTheDocument();
    expect(screen.getByText(/esta é a sua conta/)).toBeInTheDocument();
  });
});
