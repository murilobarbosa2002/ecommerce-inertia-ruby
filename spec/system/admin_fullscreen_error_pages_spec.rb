require "rails_helper"

# Páginas 500 e de sessão expirada (docs/adr/0058) num Chromium real: ficam em
# tela cheia (sem menu nem barra do painel), o título recebe o foco, o código do
# erro se copia e nenhuma das duas traz detalhe técnico. Status HTTP, foco e a
# área de transferência só existem num navegador de verdade.
RSpec.describe "Páginas de erro em tela cheia", type: :system do
  def raise_on_login_page
    allow_any_instance_of(AdminPanel::SessionsController).to receive(:new).and_raise(StandardError, "segredo interno do banco")
  end

  def work_on_login_page
    allow_any_instance_of(AdminPanel::SessionsController).to receive(:new).and_call_original
  end

  context "500" do
    around do |example|
      env_config = Rails.application.env_config
      original = env_config.slice("action_dispatch.show_exceptions", "action_dispatch.show_detailed_exceptions")
      raise_server_errors = Capybara.raise_server_errors
      env_config["action_dispatch.show_exceptions"] = :all
      env_config["action_dispatch.show_detailed_exceptions"] = false
      Capybara.raise_server_errors = false
      example.run
    ensure
      env_config.merge!(original)
      Capybara.raise_server_errors = raise_server_errors
    end

    before do
      raise_on_login_page
      visit new_admin_session_path
      expect(page).to have_css("h1", text: "Algo deu errado do nosso lado", wait: BrowserHelpers::SIGN_IN_WAIT)
    end

    it "responde com status 500, em tela cheia, e o título recebe o foco" do
      expect(page.status_code).to eq(500)
      expect(page).to have_no_css("aside")
      expect(page).to have_no_css("header")
      expect(page.evaluate_script("document.activeElement.tagName")).to eq("H1")
    end

    it "mostra o request_id como código do erro e nenhum detalhe técnico" do
      code = find("code").text

      expect(code).to match(/\A[0-9a-f-]{36}\z/)
      expect(page).to have_content("Código do erro")
      expect(page).to have_no_content("segredo interno do banco")
      expect(page).to have_no_content("StandardError")
      expect(page.html).not_to include(Rails.root.to_s)
    end

    it "copia o código do erro para a área de transferência" do
      page.execute_script(<<~JS)
        window.__copiedText = null;
        const originalWriteText = navigator.clipboard.writeText.bind(navigator.clipboard);
        navigator.clipboard.writeText = (text) => {
          window.__copiedText = text;
          return originalWriteText(text);
        };
      JS

      find("button[aria-label='Copiar código do erro']").click

      expect(page).to have_css("button[aria-label='Código copiado']")
      expect(page.evaluate_script("window.__copiedText")).to eq(find("code").text)
    end

    it "'Tentar de novo' recarrega a página e, passado o erro, mostra a tela pedida" do
      work_on_login_page

      click_button "Tentar de novo"

      expect(page).to have_content("Acesse o painel administrativo da loja.", wait: BrowserHelpers::SIGN_IN_WAIT)
      expect(page).to have_no_css("h1", text: "Algo deu errado do nosso lado")
    end

    it "'Ir para o painel' leva ao painel" do
      work_on_login_page

      click_link "Ir para o painel"

      expect(page).to have_current_path(new_admin_session_path, wait: BrowserHelpers::SIGN_IN_WAIT)
    end
  end

  context "sessão expirada (token CSRF vencido)" do
    around do |example|
      original = ActionController::Base.allow_forgery_protection
      ActionController::Base.allow_forgery_protection = true
      example.run
    ensure
      ActionController::Base.allow_forgery_protection = original
    end

    def expire_csrf_token_and_submit_login
      admin = create(:admin)
      visit new_admin_session_path
      fill_in "E-mail", with: admin.email_address, wait: BrowserHelpers::SIGN_IN_WAIT
      fill_in "Senha", with: AdminCredentials::VALID_PASSWORD, wait: BrowserHelpers::SIGN_IN_WAIT
      page.execute_script("document.cookie = 'XSRF-TOKEN=vencido; path=/'")
      click_button "Entrar", wait: BrowserHelpers::SIGN_IN_WAIT
    end

    it "mostra a página de sessão expirada em tela cheia, com o título em foco" do
      expire_csrf_token_and_submit_login

      expect(page).to have_css("h1", text: "Sua sessão expirou", wait: BrowserHelpers::SIGN_IN_WAIT)
      expect(page).to have_content("Por segurança")
      expect(page).to have_no_css("aside")
      expect(page.evaluate_script("document.activeElement.tagName")).to eq("H1")
      expect(page.html).not_to include("InvalidAuthenticityToken")
    end

    it "'Entrar de novo' leva ao login" do
      expire_csrf_token_and_submit_login
      expect(page).to have_css("h1", text: "Sua sessão expirou", wait: BrowserHelpers::SIGN_IN_WAIT)

      click_link "Entrar de novo"

      expect(page).to have_current_path(new_admin_session_path, wait: BrowserHelpers::SIGN_IN_WAIT)
      expect(page).to have_content("Acesse o painel administrativo da loja.", wait: BrowserHelpers::SIGN_IN_WAIT)
    end
  end
end
