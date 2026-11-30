require "rails_helper"

RSpec.describe "Admin::DesignSystems", type: :request do
  def sign_in(admin)
    post admin_session_path, params: { email_address: admin.email_address, password: AdminCredentials::VALID_PASSWORD }
    return unless admin.otp_required_for_login?

    post admin_two_factor_authentication_path, params: { otp_code: ROTP::TOTP.new(admin.otp_secret).now }
  end

  def inertia_headers
    { "X-Inertia" => "true", "X-Inertia-Version" => InertiaRails.configuration.version.to_s }
  end

  describe "GET /admin/design-system" do
    it "renderiza a galeria pro admin autenticado, sem exigir permissão específica" do
      sign_in(create(:admin, :with_two_factor_enabled))

      get admin_design_system_path, headers: inertia_headers

      expect(response).to have_http_status(:ok)
      expect(JSON.parse(response.body).fetch("component")).to eq("Admin/DesignSystem/Show")
    end

    it "redireciona pro login quando não autenticado" do
      get admin_design_system_path

      expect(response).to redirect_to(new_admin_session_path)
    end

    it "redireciona pra configurar o 2FA quando o admin ainda não tem 2FA ativo (docs/adr/0040)" do
      sign_in(create(:admin))

      get admin_design_system_path

      expect(response).to redirect_to(new_admin_two_factor_path)
    end
  end
end
