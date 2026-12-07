require "rails_helper"

RSpec.describe "Admin: páginas de erro 404 e 403", type: :request do
  def sign_in(admin)
    post admin_session_path, params: { email_address: admin.email_address, password: AdminCredentials::VALID_PASSWORD }
    return unless admin.otp_required_for_login?

    post admin_two_factor_authentication_path, params: { otp_code: ROTP::TOTP.new(admin.otp_secret).now }
  end

  def admin_with(*permission_keys)
    role = create(:role)
    permission_keys.each do |key|
      role.permissions << (Permission.find_by(key: key) || create(:permission, key: key))
    end
    create(:admin, :with_two_factor_enabled, role: role)
  end

  describe "404" do
    it "registro inexistente vira a página 404 do painel, com status 404" do
      sign_in(admin_with("manage_admins"))

      get edit_admin_admin_path(0)

      expect_not_found_page
    end

    it "vale para papel inexistente também" do
      sign_in(admin_with("manage_roles"))

      patch admin_role_path(0), params: { name: "x", change_reason: "x" }

      expect_not_found_page
    end

    it "endereço desconhecido sob /admin vira a página 404, em qualquer profundidade e método" do
      sign_in(admin_with)

      get "/admin/nao-existe"
      expect_not_found_page

      get "/admin/um/dois/tres"
      expect_not_found_page

      post "/admin/nao-existe"
      expect_not_found_page
    end

    it "a página 404 vem com o layout do painel (identidade e permissões da conta)" do
      admin = admin_with("manage_admins")
      sign_in(admin)

      get "/admin/nao-existe"

      props = inertia_page["props"]
      expect(props["current_admin"]).to include("email_address" => admin.email_address)
      expect(props["current_admin_permissions"]).to include("manage_admins")
    end

    it "quem não está logado vai para o login e nunca vê o 404" do
      get "/admin/nao-existe"

      expect(response).to redirect_to(new_admin_session_path)
      expect(response.body).not_to include("Admin/Errors/NotFound")
    end

    it "quem está sem 2FA ativo vai para a configuração do 2FA, não para o 404" do
      role = create(:role)
      sign_in(create(:admin, role: role, otp_required_for_login: false))

      get "/admin/nao-existe"

      expect(response).to redirect_to(new_admin_two_factor_path)
    end

    it "não traz detalhe técnico (classe da exceção, caminho de arquivo, backtrace)" do
      sign_in(admin_with("manage_admins"))

      get edit_admin_admin_path(0)

      expect(response.body).not_to match(/RecordNotFound|ActiveRecord|app\/controllers|\.rb:\d+/)
    end

    it "rotas que existem continuam funcionando (a rota que captura tudo é a última)" do
      sign_in(admin_with("manage_admins"))

      get admin_admins_path

      expect(response).to have_http_status(:ok)
      expect(inertia_page["component"]).to eq("Admin/Admins/Index")
    end
  end

  describe "403" do
    it "mostra a página 403 com a chave da permissão exigida" do
      sign_in(admin_with)

      get admin_roles_path

      expect_forbidden_page("manage_roles")
    end

    it "a checagem de permissão vem antes da busca do registro: com ou sem registro, a resposta é a mesma" do
      sign_in(admin_with)
      existing = create(:admin)

      get edit_admin_admin_path(existing)
      existing_page = inertia_page.slice("component", "props").dup
      existing_status = response.status

      get edit_admin_admin_path(0)

      expect(response.status).to eq(existing_status)
      expect(inertia_page.slice("component", "props")).to eq(existing_page)
      expect(response).to have_http_status(:forbidden)
    end

    it "em requisição que não é GET também é 403 e nada muda" do
      sign_in(admin_with)

      expect {
        post admin_admins_path, params: { first_name: "Novo", last_name: "Admin", email_address: "novo@example.com" }
      }.not_to change(Admin, :count)

      expect_forbidden_page("manage_admins")
    end

    it "a página 403 não menciona registros nem o motivo além da permissão" do
      sign_in(admin_with)
      create(:admin, email_address: "segredo@example.com")

      get admin_admins_path

      expect(response.body).not_to include("segredo@example.com")
      expect(inertia_page["props"].keys).to include("permission")
    end
  end
end
