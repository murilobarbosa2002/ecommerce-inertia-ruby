require "rails_helper"

RSpec.describe "Admin::RoleDrafts", type: :request do
  def sign_in(admin)
    post admin_session_path, params: { email_address: admin.email_address, password: AdminCredentials::VALID_PASSWORD }
    post admin_two_factor_authentication_path, params: { otp_code: ROTP::TOTP.new(admin.otp_secret).now }
  end

  def inertia_props(path, params = {})
    get path, params: params,
              headers: { "X-Inertia" => "true", "X-Inertia-Version" => InertiaRails.configuration.version.to_s }
    JSON.parse(response.body).fetch("props")
  end

  let(:manage_roles) { create(:permission, key: "manage_roles") }
  let(:role_with_permission) { create(:role).tap { |role| role.permissions << manage_roles } }
  let(:role_without_permission) { create(:role) }
  let!(:viewer) { create(:admin, :with_two_factor_enabled, role: role_with_permission) }

  describe "autorização" do
    it "bloqueia criar, atualizar e descartar para quem não tem manage_roles" do
      sign_in(create(:admin, :with_two_factor_enabled, role: role_without_permission))
      draft = create(:role_draft, name: "original")

      post admin_role_drafts_path, params: { name: "x" }
      expect(response).to have_http_status(:forbidden)
      patch admin_role_draft_path(draft), params: { name: "x" }
      expect(response).to have_http_status(:forbidden)
      delete admin_role_draft_path(draft)
      expect(response).to have_http_status(:forbidden)

      expect(RoleDraft.count).to eq(1)
      expect(draft.reload.name).to eq("original")
    end
  end

  describe "POST /admin/role_drafts" do
    before { sign_in(viewer) }

    it "cria o rascunho de papel novo do próprio admin logado e volta para a página" do
      post admin_role_drafts_path, params: { name: "gerente", permission_ids: [ manage_roles.id ] },
                                   headers: { "Referer" => admin_roles_url(roles_open: "new") }

      expect(response).to redirect_to(admin_roles_url(roles_open: "new"))
      expect(RoleDraft.last).to have_attributes(
        name: "gerente", permission_ids: [ manage_roles.id ], author_id: viewer.id, role_id: nil
      )
    end

    it "repetir o create atualiza o mesmo rascunho em vez de criar outro" do
      post admin_role_drafts_path, params: { name: "gerente" }
      post admin_role_drafts_path, params: { name: "gerente-2" }

      expect(RoleDraft.count).to eq(1)
      expect(RoleDraft.last.name).to eq("gerente-2")
    end

    it "com role_id cria o rascunho de edição daquele papel" do
      target = create(:role, name: "suporte")

      post admin_role_drafts_path, params: { role_id: target.id, name: "suporte-novo" }

      expect(RoleDraft.last).to have_attributes(role_id: target.id, name: "suporte-novo")
    end

    it "não cria rascunho de edição do owner" do
      owner = create(:role, name: "owner")

      expect { post admin_role_drafts_path, params: { role_id: owner.id, name: "x" } }
        .not_to change(RoleDraft, :count)
    end

    it "não cria rascunho de editor em branco" do
      expect { post admin_role_drafts_path, params: { name: "" } }.not_to change(RoleDraft, :count)
    end
  end

  describe "PATCH e DELETE" do
    before { sign_in(viewer) }

    it "quem tem manage_roles continua o rascunho de outra pessoa, mantendo o autor" do
      draft = create(:role_draft, name: "a")
      author = draft.author

      patch admin_role_draft_path(draft), params: { name: "b" }

      expect(draft.reload).to have_attributes(name: "b", author_id: author.id)
    end

    it "descartar apaga o rascunho e registra o evento" do
      draft = create(:role_draft)

      expect { delete admin_role_draft_path(draft) }
        .to change(RoleDraft, :count).by(-1)
        .and change { AuditEvent.role_draft_discarded.count }.by(1)
    end

    it "descartar nunca altera o papel real" do
      target = create(:role, name: "suporte")
      draft = create(:role_draft, role: target, name: "outro")

      delete admin_role_draft_path(draft)

      expect(target.reload.name).to eq("suporte")
    end
  end

  describe "GET /admin/roles com rascunhos" do
    before { sign_in(viewer) }

    it "marca na lista o papel que tem rascunho e conta os rascunhos" do
      with = create(:role, name: "com-rascunho")
      create(:role, name: "sem-rascunho")
      create(:role_draft, role: with)

      props = inertia_props(admin_roles_path)

      flags = props.dig("roles", "records").to_h { |r| [ r["name"], r["has_draft"] ] }
      expect(flags).to include("com-rascunho" => true, "sem-rascunho" => false)
      expect(props["counts"]["drafts"]).to eq(1)
    end

    it "envia o rascunho do papel aberto, com autor e hora" do
      target = create(:role, name: "suporte")
      author = create(:admin, first_name: "Bia", last_name: "Souza")
      create(:role_draft, role: target, author: author, name: "suporte-2", permission_ids: [ 7 ])

      props = inertia_props(admin_roles_path, roles_open: target.id)

      expect(props["draft"]).to include(
        "kind" => "edit", "name" => "suporte-2", "permission_ids" => [ 7 ], "author_name" => "Bia Souza"
      )
      expect(props["draft"]["updated_at"]).to be_present
    end

    it "no papel novo envia o rascunho do próprio admin, ou o pedido por ?draft=ID" do
      mine = create(:role_draft, author: viewer, name: "meu")
      other = create(:role_draft, name: "de-outra-pessoa")

      expect(inertia_props(admin_roles_path, roles_open: "new")["draft"]).to include("id" => mine.id)
      expect(inertia_props(admin_roles_path, roles_open: "new", draft: other.id)["draft"]).to include("id" => other.id)
    end

    it "sem papel aberto nem criação, não envia rascunho; o owner nunca tem" do
      create(:role_draft, author: viewer)
      owner = create(:role, name: "owner")

      expect(inertia_props(admin_roles_path)["draft"]).to be_nil
      expect(inertia_props(admin_roles_path, roles_open: owner.id)["draft"]).to be_nil
    end

    it "a aba Rascunhos lista os rascunhos (não os papéis), com a busca" do
      create(:role, name: "papel-real")
      create(:role_draft, name: "alpha")
      create(:role_draft, name: "beta")

      props = inertia_props(admin_roles_path, roles_status: "draft", roles_search: "alp")

      expect(props["roles"]).to include("kind" => "drafts", "total_count" => 1)
      expect(props["roles"]["records"].pluck("name")).to eq([ "alpha" ])
    end
  end

  describe "publicar ao salvar o papel de verdade" do
    before { sign_in(viewer) }

    it "criar o papel remove o rascunho de papel novo e registra role_draft_published" do
      draft = create(:role_draft, author: viewer, name: "gerente")

      expect do
        post admin_roles_path, params: { name: "gerente", permission_ids: [], change_reason: "Time novo", draft_id: draft.id }
      end.to change(Role, :count).by(1).and change(RoleDraft, :count).by(-1)

      expect(AuditEvent.role_draft_published.count).to eq(1)
    end

    it "criar com erro mantém o rascunho" do
      create(:role, name: "duplicado")
      draft = create(:role_draft, author: viewer, name: "duplicado")

      expect do
        post admin_roles_path, params: { name: "duplicado", permission_ids: [], change_reason: "x", draft_id: draft.id }
      end.not_to change(RoleDraft, :count)
    end

    it "salvar o papel remove o rascunho de edição dele" do
      target = create(:role, name: "suporte")
      create(:role_draft, role: target, name: "suporte-2")

      patch admin_role_path(target), params: { name: "suporte-2", permission_ids: [], change_reason: "Ajuste" }

      expect(RoleDraft.where(role_id: target.id)).to be_empty
      expect(AuditEvent.role_draft_published.count).to eq(1)
    end

    it "salvar com erro (sem motivo) mantém o rascunho" do
      target = create(:role, name: "suporte")
      create(:role_draft, role: target, name: "suporte-2")

      patch admin_role_path(target), params: { name: "suporte-2", permission_ids: [], change_reason: "" }

      expect(RoleDraft.where(role_id: target.id)).not_to be_empty
    end
  end
end
