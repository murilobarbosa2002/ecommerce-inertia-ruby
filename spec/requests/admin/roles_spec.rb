require "rails_helper"

RSpec.describe "Admin::Roles", type: :request do
  def sign_in(admin)
    post admin_session_path, params: { email_address: admin.email_address, password: AdminCredentials::VALID_PASSWORD }
    return unless admin.otp_required_for_login?

    post admin_two_factor_authentication_path, params: { otp_code: ROTP::TOTP.new(admin.otp_secret).now }
  end

  let(:manage_roles) { create(:permission, key: "manage_roles") }
  let(:role_with_permission) do
    create(:role).tap { |role| role.permissions << manage_roles }
  end
  let(:role_without_permission) { create(:role) }

  describe "autorização" do
    it "bloqueia GET /admin/roles pra admin sem a permissão manage_roles" do
      admin = create(:admin, :with_two_factor_enabled, role: role_without_permission)
      sign_in(admin)

      get admin_roles_path

      expect_forbidden_page("manage_roles")
    end

    it "permite GET /admin/roles pra admin com a permissão manage_roles" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)

      get admin_roles_path

      expect(response).to have_http_status(:ok)
    end
  end

  describe "GET /admin/roles" do
    def inertia_props(params = {})
      get admin_roles_path, params: params,
                             headers: { "X-Inertia" => "true", "X-Inertia-Version" => InertiaRails.configuration.version.to_s }
      JSON.parse(response.body).fetch("props")
    end

    it "lista os papéis existentes" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      create(:role, name: "outro-papel")

      get admin_roles_path

      expect(response).to have_http_status(:ok)
    end

    it "filtra pela busca enviada" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      create(:role, name: "Suporte")

      props = inertia_props(roles_search: "Suporte")

      expect(props.dig("roles", "records").pluck("name")).to eq([ "Suporte" ])
    end

    it "devolve a contagem de admins de cada papel, os totais e todas as permissões" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      suporte = create(:role, name: "Suporte")
      create_list(:admin, 2, role: suporte)

      props = inertia_props(roles_search: "Suporte")

      expect(props.dig("roles", "records").first).to include("name" => "Suporte", "admins_count" => 2)
      expect(props["counts"]).to eq("roles" => Role.count, "permissions" => Permission.count, "drafts" => 0)
      expect(props["permissions"].pluck("key")).to include("manage_roles")
      expect(props["open_role"]).to be_nil
    end

    context "com o detalhe aberto (roles_open)" do
      let(:suporte) { create(:role, name: "Suporte") }

      before { create(:admin, first_name: "Bia", last_name: "Souza", email_address: "bia@example.com", role: suporte) }

      it "traz as permissões do papel e a contagem de admins" do
        sign_in(create(:admin, :with_two_factor_enabled, role: role_with_permission))
        suporte.permissions << manage_roles

        open_role = inertia_props(roles_open: suporte.id).fetch("open_role")

        expect(open_role).to include("id" => suporte.id, "admins_count" => 1, "permission_keys" => [ "manage_roles" ])
      end

      it "lista os admins do papel para quem também tem manage_admins" do
        manage_admins = create(:permission, key: "manage_admins")
        role_with_permission.permissions << manage_admins
        sign_in(create(:admin, :with_two_factor_enabled, role: role_with_permission))

        open_role = inertia_props(roles_open: suporte.id).fetch("open_role")

        expect(open_role["admins"]).to eq([ { "id" => suporte.admins.first.id, "name" => "Bia Souza", "email_address" => "bia@example.com" } ])
      end

      it "sem manage_admins devolve só a contagem, nunca as pessoas" do
        sign_in(create(:admin, :with_two_factor_enabled, role: role_with_permission))

        open_role = inertia_props(roles_open: suporte.id).fetch("open_role")

        expect(open_role["admins"]).to be_nil
        expect(open_role["admins_count"]).to eq(1)
        expect(response.body).not_to include("bia@example.com")
      end

      it "id de papel inexistente abre nada, sem erro" do
        sign_in(create(:admin, :with_two_factor_enabled, role: role_with_permission))

        expect(inertia_props(roles_open: 0).fetch("open_role")).to be_nil
      end
    end
  end

  describe "POST /admin/roles" do
    it "cria um papel novo com as permissões marcadas" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      extra_permission = create(:permission, key: "manage_store_settings")

      expect do
        post admin_roles_path, params: {
          name: "gerente",
          permission_ids: [ manage_roles.id, extra_permission.id ],
          change_reason: "Papel novo pro time de gerência"
        }
      end.to change(Role, :count).by(1)

      created_role = Role.find_by(name: "gerente")
      expect(response).to redirect_to(admin_roles_path(roles_open: created_role.id))
      expect(created_role.permissions).to contain_exactly(manage_roles, extra_permission)
      version = created_role.versions.last
      expect(version.event).to eq("create")
      expect(version.whodunnit).to eq(admin.id.to_s)
      expect(version.change_reason).to eq("Papel novo pro time de gerência")
    end

    it "não cria e redireciona de volta quando o nome já existe" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      create(:role, name: "duplicado")

      expect do
        post admin_roles_path, params: {
          name: "duplicado",
          permission_ids: [],
          change_reason: "Teste"
        }
      end.not_to change(Role, :count)

      expect(response).to redirect_to(admin_roles_path(roles_open: "new"))
    end

    it "não cria sem motivo da alteração" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)

      expect do
        post admin_roles_path, params: {
          name: "sem-motivo",
          permission_ids: [],
          change_reason: ""
        }
      end.not_to change(Role, :count)

      expect(response).to redirect_to(admin_roles_path(roles_open: "new"))
    end
  end

  describe "PATCH /admin/roles/:id" do
    it "atualiza as permissões do papel, registrando versão no PaperTrail" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      extra_permission = create(:permission, key: "manage_store_settings")
      target = create(:role, name: "papel-alvo")

      expect do
        patch admin_role_path(target), params: {
          name: target.name,
          permission_ids: [ extra_permission.id ],
          change_reason: "Concedendo acesso às configurações da loja"
        }
      end.to change { target.reload.permissions.to_a }.from([]).to([ extra_permission ])

      expect(response).to redirect_to(admin_roles_path(roles_open: target.id))
    end

    it "exige motivo da alteração mesmo quando só a lista de permissões muda (nome igual)" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      extra_permission = create(:permission, key: "manage_store_settings")
      target = create(:role, name: "papel-sem-motivo")

      patch admin_role_path(target), params: {
        name: target.name,
        permission_ids: [ extra_permission.id ],
        change_reason: ""
      }

      expect(target.reload.permissions).to be_empty
      expect(response).to redirect_to(admin_roles_path(roles_open: target.id))
      expect(flash[:alert]).to eq("Motivo da alteração não pode ficar em branco")
    end

    it "registra no PaperTrail do RolePermission qual permissão foi concedida, por quem e com qual motivo" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      extra_permission = create(:permission, key: "manage_store_settings")
      target = create(:role, name: "papel-auditado")

      patch admin_role_path(target), params: {
        name: target.name,
        permission_ids: [ extra_permission.id ],
        change_reason: "Concedendo acesso às configurações da loja"
      }

      role_permission = target.role_permissions.find_by(permission: extra_permission)
      version = role_permission.versions.last
      expect(version.event).to eq("create")
      expect(version.whodunnit).to eq(admin.id.to_s)
      expect(version.change_reason).to eq("Concedendo acesso às configurações da loja")
    end

    it "atualiza o nome do papel, registrando versão no PaperTrail com motivo e quem alterou" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      target = create(:role, name: "nome-antigo")

      patch admin_role_path(target), params: {
        name: "nome-novo",
        permission_ids: [],
        change_reason: "Corrigindo o nome do papel"
      }

      expect(response).to redirect_to(admin_roles_path(roles_open: target.id))
      expect(target.reload.name).to eq("nome-novo")
      version = target.versions.last
      expect(version.whodunnit).to eq(admin.id.to_s)
      expect(version.change_reason).to eq("Corrigindo o nome do papel")
    end

    it "registra no PaperTrail quem revogou uma permissão e com qual motivo, mesmo o registro sendo removido" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      kept_permission = create(:permission, key: "manage_store_settings")
      revoked_permission = create(:permission, key: "delete_admins")
      target = create(:role, name: "papel-revogado", permission_ids: [ kept_permission.id, revoked_permission.id ])

      expect do
        patch admin_role_path(target), params: {
          name: target.name,
          permission_ids: [ kept_permission.id ],
          change_reason: "Revogando acesso indevido"
        }
      end.to change { target.reload.permissions.to_a }.from([ kept_permission, revoked_permission ]).to([ kept_permission ])

      version = PaperTrail::Version.where(item_type: "RolePermission", event: "destroy").last
      expect(version.whodunnit).to eq(admin.id.to_s)
      expect(version.change_reason).to eq("Revogando acesso indevido")
    end
  end

  describe "papel owner" do
    let(:admin) { create(:admin, :with_two_factor_enabled, role: role_with_permission) }
    let(:owner_role) { create(:role, name: "owner") }

    before { sign_in(admin) }

    it "recusa editar o owner, sem alterar nome nem permissões" do
      extra_permission = create(:permission, key: "manage_store_settings")

      patch admin_role_path(owner_role), params: {
        name: "renomeado",
        permission_ids: [ extra_permission.id ],
        change_reason: "Tentando editar o owner"
      }

      expect(response).to redirect_to(admin_roles_path(roles_open: owner_role.id))
      expect(flash[:alert]).to eq("O papel owner não pode ser alterado nem excluído")
      expect(owner_role.reload.name).to eq("owner")
      expect(owner_role.permissions).to be_empty
    end

    it "recusa excluir o owner" do
      owner_role

      expect do
        delete admin_role_path(owner_role), params: { change_reason: "Tentando excluir o owner" }
      end.not_to change(Role, :count)

      expect(response).to redirect_to(admin_roles_path(roles_open: owner_role.id))
      expect(flash[:alert]).to eq("O papel owner não pode ser alterado nem excluído")
    end

    it "marca o owner como imutável nos dados enviados à lista" do
      owner_role
      create(:role, name: "comum")

      get admin_roles_path, headers: { "X-Inertia" => "true", "X-Inertia-Version" => InertiaRails.configuration.version.to_s }

      records = response.parsed_body.dig("props", "roles", "records")
      expect(records.to_h { |r| [ r["name"], r["immutable"] ] }).to include("owner" => true, "comum" => false)
    end
  end

  describe "GET /admin/roles?roles_open=new" do
    it "sinaliza que o editor de papel novo está aberto" do
      sign_in(create(:admin, :with_two_factor_enabled, role: role_with_permission))

      get admin_roles_path(roles_open: "new"),
          headers: { "X-Inertia" => "true", "X-Inertia-Version" => InertiaRails.configuration.version.to_s }

      expect(response.parsed_body.dig("props", "creating")).to be(true)
      expect(response.parsed_body.dig("props", "open_role")).to be_nil
    end

    it "não sinaliza criação por padrão" do
      sign_in(create(:admin, :with_two_factor_enabled, role: role_with_permission))

      get admin_roles_path,
          headers: { "X-Inertia" => "true", "X-Inertia-Version" => InertiaRails.configuration.version.to_s }

      expect(response.parsed_body.dig("props", "creating")).to be(false)
    end
  end

  describe "DELETE /admin/roles/:id" do
    let(:admin) { create(:admin, :with_two_factor_enabled, role: role_with_permission) }

    before { sign_in(admin) }

    it "exclui o papel registrando versão no PaperTrail com motivo e quem excluiu" do
      target = create(:role, name: "temporario")

      expect do
        delete admin_role_path(target), params: { change_reason: "Papel não é mais usado" }
      end.to change(Role, :count).by(-1)

      expect(response).to redirect_to(admin_roles_path)
      expect(flash[:notice]).to eq("Papel excluído com sucesso")
      version = PaperTrail::Version.where(item_type: "Role", item_id: target.id, event: "destroy").last
      expect(version.whodunnit).to eq(admin.id.to_s)
      expect(version.change_reason).to eq("Papel não é mais usado")
    end

    it "não exclui sem motivo" do
      target = create(:role, name: "sem-motivo-excluir")

      expect do
        delete admin_role_path(target), params: { change_reason: "" }
      end.not_to change(Role, :count)

      expect(response).to redirect_to(admin_roles_path(roles_open: target.id))
      expect(flash[:alert]).to be_present
    end

    it "não exclui um papel que ainda tem admins" do
      target = create(:role, name: "em-uso")
      create(:admin, role: target)

      expect do
        delete admin_role_path(target), params: { change_reason: "Limpeza" }
      end.not_to change(Role, :count)

      expect(response).to redirect_to(admin_roles_path(roles_open: target.id))
      expect(flash[:alert]).to be_present
    end

    it "bloqueia a exclusão pra admin sem a permissão manage_roles" do
      sign_in(create(:admin, :with_two_factor_enabled, role: role_without_permission))
      target = create(:role, name: "protegido")

      expect do
        delete admin_role_path(target), params: { change_reason: "Teste" }
      end.not_to change(Role, :count)
    end
  end
end
