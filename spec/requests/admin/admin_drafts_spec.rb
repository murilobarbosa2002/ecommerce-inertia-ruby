require "rails_helper"

RSpec.describe "Admin::AdminDrafts", type: :request do
  def sign_in(admin)
    post admin_session_path, params: { email_address: admin.email_address, password: AdminCredentials::VALID_PASSWORD }
    post admin_two_factor_authentication_path, params: { otp_code: ROTP::TOTP.new(admin.otp_secret).now }
  end

  def inertia_props(path, params = {})
    get path, params: params,
              headers: { "X-Inertia" => "true", "X-Inertia-Version" => InertiaRails.configuration.version.to_s }
    JSON.parse(response.body).fetch("props")
  end

  let(:manage_admins) { create(:permission, key: "manage_admins") }
  let(:role_with_permission) { create(:role).tap { |role| role.permissions << manage_admins } }
  let(:role_without_permission) { create(:role) }
  let!(:viewer) { create(:admin, :with_two_factor_enabled, role: role_with_permission) }

  describe "autorização" do
    it "bloqueia criar, atualizar e descartar para quem não tem manage_admins" do
      sign_in(create(:admin, :with_two_factor_enabled, role: role_without_permission))
      draft = create(:admin_draft)

      post admin_admin_drafts_path, params: { first_name: "Ana" }
      expect(response).to have_http_status(:forbidden)
      patch admin_admin_draft_path(draft), params: { first_name: "Ana" }
      expect(response).to have_http_status(:forbidden)
      delete admin_admin_draft_path(draft)
      expect(response).to have_http_status(:forbidden)

      expect(AdminDraft.count).to eq(1)
      expect(draft.reload.first_name).to eq("Rascunho")
    end
  end

  describe "POST /admin/admin_drafts" do
    before { sign_in(viewer) }

    it "cria o rascunho de novo admin do próprio admin logado, sem guardar senha" do
      post admin_admin_drafts_path, params: { first_name: "Ana", email_address: "ana@example.com", password: "segredo" },
                                    headers: { "Referer" => new_admin_admin_url }

      expect(response).to redirect_to(new_admin_admin_url)
      expect(AdminDraft.last).to have_attributes(first_name: "Ana", author_id: viewer.id, admin_id: nil)
      expect(AdminDraft.column_names).not_to include("password", "password_digest")
    end

    it "repetir o create atualiza o mesmo rascunho em vez de criar outro" do
      post admin_admin_drafts_path, params: { first_name: "Ana" }
      post admin_admin_drafts_path, params: { first_name: "Ana Maria" }

      expect(AdminDraft.count).to eq(1)
      expect(AdminDraft.last.first_name).to eq("Ana Maria")
    end

    it "com admin_id cria o rascunho de edição daquele admin" do
      target = create(:admin, role: role_without_permission)

      post admin_admin_drafts_path, params: { admin_id: target.id, first_name: "Novo nome" }

      expect(AdminDraft.last).to have_attributes(admin_id: target.id, first_name: "Novo nome")
    end

    it "404 para admin_id inexistente" do
      post admin_admin_drafts_path, params: { admin_id: 0, first_name: "Ana" }

      expect(response).to have_http_status(:not_found)
      expect(AdminDraft.count).to eq(0)
    end

    it "ignora formulário em branco" do
      post admin_admin_drafts_path, params: { first_name: "", email_address: "" }

      expect(AdminDraft.count).to eq(0)
    end

    it "não aceita campos fora da lista (autor e admin_id vindos de params de rascunho)" do
      other = create(:admin)

      patch_draft = create(:admin_draft, author: viewer)
      patch admin_admin_draft_path(patch_draft), params: { first_name: "Ana", author_id: other.id }

      expect(patch_draft.reload.author_id).to eq(viewer.id)
    end
  end

  describe "PATCH /admin/admin_drafts/:id" do
    before { sign_in(viewer) }

    it "outra pessoa com manage_admins continua o rascunho sem trocar o autor" do
      author = create(:admin)
      draft = create(:admin_draft, author: author, first_name: "Ana")

      patch admin_admin_draft_path(draft), params: { first_name: "Ana Maria" }

      expect(draft.reload).to have_attributes(first_name: "Ana Maria", author_id: author.id)
    end

    it "404 para rascunho inexistente" do
      patch admin_admin_draft_path(0), params: { first_name: "Ana" }

      expect(response).to have_http_status(:not_found)
    end
  end

  describe "DELETE /admin/admin_drafts/:id" do
    before { sign_in(viewer) }

    it "descarta o rascunho e registra o evento" do
      draft = create(:admin_draft)

      expect { delete admin_admin_draft_path(draft) }
        .to change(AdminDraft, :count).by(-1)
        .and change { AuditEvent.admin_draft_discarded.count }.by(1)
    end
  end

  describe "telas de novo e editar admin" do
    before { sign_in(viewer) }

    it "o novo admin traz o rascunho do próprio admin logado" do
      create(:admin_draft, author: viewer, first_name: "Ana")
      create(:admin_draft, first_name: "De outra pessoa")

      draft = inertia_props(new_admin_admin_path)["draft"]

      expect(draft).to include("first_name" => "Ana", "kind" => "new")
    end

    it "o novo admin com ?draft= abre o rascunho de outra pessoa" do
      other = create(:admin_draft, first_name: "De outra pessoa")

      expect(inertia_props(new_admin_admin_path, draft: other.id)["draft"]).to include("id" => other.id)
    end

    it "sem rascunho, a prop é nula" do
      expect(inertia_props(new_admin_admin_path)["draft"]).to be_nil
    end

    it "o editar traz o rascunho daquele admin" do
      target = create(:admin, role: role_without_permission)
      create(:admin_draft, admin: target, first_name: "Editado")

      draft = inertia_props(edit_admin_admin_path(target))["draft"]

      expect(draft).to include("first_name" => "Editado", "kind" => "edit", "admin_id" => target.id)
    end
  end

  describe "publicar o rascunho" do
    before { sign_in(viewer) }

    it "criar o admin apaga o rascunho e registra a publicação" do
      draft = create(:admin_draft, author: viewer)

      expect {
        post admin_admins_path, params: {
          email_address: "novo@example.com", password: AdminCredentials::VALID_PASSWORD,
          password_confirmation: AdminCredentials::VALID_PASSWORD, first_name: "Novo", last_name: "Admin",
          role_id: role_without_permission.id, change_reason: "Contratação", draft_id: draft.id
        }
      }.to change(AdminDraft, :count).by(-1)
       .and change { AuditEvent.admin_draft_published.count }.by(1)
    end

    it "criar o admin com erro mantém o rascunho" do
      draft = create(:admin_draft, author: viewer)

      post admin_admins_path, params: { email_address: "", draft_id: draft.id }

      expect(AdminDraft.exists?(draft.id)).to be(true)
    end

    it "salvar a edição apaga o rascunho daquele admin" do
      target = create(:admin, role: role_without_permission)
      create(:admin_draft, admin: target)

      expect {
        patch admin_admin_path(target), params: {
          first_name: "Outro", role_id: role_without_permission.id, change_reason: "Correção"
        }
      }.to change(AdminDraft, :count).by(-1)
    end

    it "salvar a edição com erro mantém o rascunho" do
      target = create(:admin, role: role_without_permission)
      create(:admin_draft, admin: target)

      patch admin_admin_path(target), params: { first_name: "Outro", role_id: role_without_permission.id }

      expect(AdminDraft.count).to eq(1)
    end
  end

  describe "aba Rascunhos da lista" do
    before { sign_in(viewer) }

    it "traz os rascunhos como linhas e a contagem de rascunhos" do
      create(:admin_draft, first_name: "Ana", email_address: "ana@example.com")

      props = inertia_props(admin_admins_path, admins_status: "draft")

      expect(props.dig("admins", "records").pluck("first_name")).to eq([ "Ana" ])
      expect(props["counts"]).to include("drafts" => 1)
    end

    it "a lista normal marca o admin que tem rascunho de edição" do
      target = create(:admin, first_name: "ComRascunho", role: role_without_permission)
      create(:admin_draft, admin: target)

      records = inertia_props(admin_admins_path, admins_search: "ComRascunho").dig("admins", "records")

      expect(records.first).to include("has_draft" => true)
    end

    it "a aba Rascunhos exige manage_admins como o resto da lista" do
      delete admin_session_path
      sign_in(create(:admin, :with_two_factor_enabled, role: role_without_permission))

      get admin_admins_path, params: { admins_status: "draft" }

      expect(response).to have_http_status(:forbidden)
    end
  end
end
