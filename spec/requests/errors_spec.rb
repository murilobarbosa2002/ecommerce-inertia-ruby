require "rails_helper"

RSpec.describe "Páginas de erro em tela cheia", type: :request do
  describe "erro 500 (docs/adr/0058)" do
    around do |example|
      env_config = Rails.application.env_config
      original = env_config.slice("action_dispatch.show_exceptions", "action_dispatch.show_detailed_exceptions")
      env_config["action_dispatch.show_exceptions"] = :all
      env_config["action_dispatch.show_detailed_exceptions"] = false
      example.run
    ensure
      env_config.merge!(original)
    end

    before do
      allow_any_instance_of(AdminPanel::SessionsController).to receive(:new).and_raise(StandardError, "segredo interno do banco")
    end

    it "devolve a página 500 com o request_id como código do erro" do
      get new_admin_session_path

      expect(response).to have_http_status(:internal_server_error)
      expect(inertia_page).to include("component" => "Admin/Errors/InternalServerError")
      expect(inertia_page["props"]).to include("request_id" => response.headers["X-Request-Id"])
      expect(inertia_page["props"]["request_id"]).to be_present
    end

    it "não mostra detalhe técnico: nem a mensagem, nem a classe, nem o caminho do arquivo" do
      get new_admin_session_path

      expect(response.body).not_to include("segredo interno do banco", "StandardError", "backtrace", Rails.root.to_s)
    end

    it "registra o request_id e a classe do erro no log" do
      allow(Rails.logger).to receive(:error).and_call_original

      get new_admin_session_path

      expect(Rails.logger).to have_received(:error).with("[500] request_id=#{response.headers['X-Request-Id']} StandardError")
    end

    it "responde como página do Inertia quando a navegação é do Inertia" do
      get new_admin_session_path, headers: { "X-Inertia" => "true" }

      expect(response).to have_http_status(:internal_server_error)
      expect(JSON.parse(response.body)).to include("component" => "Admin/Errors/InternalServerError")
    end

    it "vale para qualquer método, sem exigir token CSRF" do
      allow_any_instance_of(AdminPanel::SessionsController).to receive(:create).and_raise(StandardError, "falha")

      post admin_session_path

      expect(response).to have_http_status(:internal_server_error)
      expect(inertia_page).to include("component" => "Admin/Errors/InternalServerError")
    end
  end

  describe "endereço /500 aberto direto, sem exceção por trás" do
    it "o controller devolve 404 em vez de uma página de erro" do
      status, _headers, body = Rails.application.routes.call(Rack::MockRequest.env_for("/500"))

      expect(status).to eq(404)
      expect(body.each.to_a.join).not_to include("Admin/Errors/InternalServerError")
    end
  end

  describe "token CSRF vencido (sessão expirada)" do
    around do |example|
      original = ActionController::Base.allow_forgery_protection
      ActionController::Base.allow_forgery_protection = true
      example.run
    ensure
      ActionController::Base.allow_forgery_protection = original
    end

    def post_without_token(referer: nil)
      headers = referer ? { "Referer" => referer } : {}
      post admin_session_path, params: { email_address: "a@example.com", password: "x" }, headers: headers
    end

    it "mostra a página de sessão expirada com o status 419" do
      post_without_token

      expect(response).to have_http_status(419)
      expect(inertia_page).to include("component" => "Admin/Errors/SessionExpired")
    end

    it "guarda a tela de origem como destino do próximo login" do
      post_without_token(referer: "http://www.example.com/admin/admins?page=2")

      expect(session[:admin_return_to_after_authenticating]).to eq("/admin/admins?page=2")
    end

    [
      "http://evil.example.org/admin/admins",
      "http://www.example.com//evil.example.org/phishing",
      "http://www.example.com/admin/\\evil",
      "http://www.example.com/admin/login",
      "http://www.example.com/admin/two-factor",
      "nao é uma url",
      "javascript:alert(1)",
      ""
    ].each do |referer|
      it "não guarda como destino o Referer #{referer.inspect}, que não é uma tela do painel" do
        post_without_token(referer: referer)

        expect(response).to have_http_status(419)
        expect(session[:admin_return_to_after_authenticating]).to be_nil
      end
    end

    it "não guarda destino sem Referer" do
      post_without_token

      expect(session[:admin_return_to_after_authenticating]).to be_nil
    end

    it "não mostra detalhe técnico" do
      post_without_token

      expect(response.body).not_to include("InvalidAuthenticityToken", "CSRF", Rails.root.to_s)
    end

    it "não afeta uma requisição GET" do
      get new_admin_session_path

      expect(response).to have_http_status(:ok)
    end
  end
end
