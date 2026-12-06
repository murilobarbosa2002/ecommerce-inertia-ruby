require "rails_helper"

# Telas de acesso do painel (docs/adr/0057) num Chromium real: marca da loja,
# etiqueta do painel, fundo 3D, vidro do cartão, aviso do "lembrar de mim" e a
# garantia de que nenhuma tela expõe o e-mail da conta. O vidro (backdrop
# blur) e a cena WebGL só existem num navegador de verdade.
RSpec.describe "Telas de acesso do painel", type: :system do
  def wait_until(timeout: 10)
    deadline = Process.clock_gettime(Process::CLOCK_MONOTONIC) + timeout
    loop do
      return true if yield
      return false if Process.clock_gettime(Process::CLOCK_MONOTONIC) > deadline

      sleep 0.1
    end
  end

  describe "login" do
    before do
      StoreSetting.instance.update!(name: "Loja Aurora", change_reason: "Teste")
      visit new_admin_session_path
      expect(page).to have_css("h1", text: "Entrar", wait: 10)
    end

    it "mostra a marca da loja com a inicial no lugar do logo, a etiqueta do painel e o aviso de acesso restrito" do
      expect(page).to have_text("Loja Aurora")
      expect(page).to have_css("main", text: "L")
      expect(page).to have_text(/painel administrativo/i)
      expect(page).to have_text("Acesso restrito a administradores da loja.")
      expect(page).to have_text("Acesse o painel administrativo da loja.")
    end

    it "mostra o fundo 3D da cena atrás do cartão" do
      expect(page).to have_css("[data-scene-background][data-scene-webgl]", visible: :all, wait: 10)
    end

    it "o cartão de vidro mantém o desfoque do fundo: nenhum ancestral tem filter depois da entrada" do
      has_filter = lambda do
        page.evaluate_script(<<~JS)
          (() => {
            let node = document.querySelector("h1").closest("[class*='header-beam']").parentElement;
            while (node && node !== document.documentElement) {
              if (getComputedStyle(node).filter !== "none") return true;
              node = node.parentElement;
            }
            return false;
          })()
        JS
      end

      expect(wait_until { !has_filter.call }).to be(true)
      expect(page.evaluate_script("getComputedStyle(document.querySelector('h1').closest('[class*=header-beam]')).backdropFilter")).to include("blur")
    end

    it "o aviso do lembrar de mim muda: 24 horas sem marcar, 30 dias marcado" do
      expect(page).to have_css("#remember_me-notice", text: "Sem marcar, a sessão dura 24 horas.")

      find("button#remember_me").click

      expect(page).to have_css("#remember_me-notice", text: "30 dias")
      expect(page).to have_no_css("#remember_me-notice", text: "24 horas")
    end

    it "o botão de mostrar senha troca o tipo do campo e anuncia o estado" do
      expect(find_field("Senha")[:type]).to eq("password")

      find("button[aria-label='Mostrar senha']").click

      expect(find_field("Senha")[:type]).to eq("text")
      expect(page).to have_css("button[aria-label='Ocultar senha']")
    end
  end

  describe "esqueci minha senha e nova senha" do
    let!(:admin) { create(:admin, email_address: "dona.secreta@example.com") }

    it "a tela de nova senha não expõe o e-mail da conta nem traz campo de usuário oculto" do
      visit edit_admin_password_path(admin.password_reset_token)
      expect(page).to have_css("h1", text: "Nova senha", wait: 10)

      expect(page.html).not_to include("dona.secreta@example.com")
      expect(page.html).not_to include(admin.email_address.split("@").first)
      expect(page).to have_no_css("input[type='hidden'][autocomplete='username']", visible: :all)
      expect(page).to have_no_css("input[autocomplete='username']", visible: :all)
      expect(page).to have_text("Escolha uma senha nova para a sua conta de administrador.")
    end

    it "pedir a redefinição mostra sempre a mesma mensagem, exista ou não a conta" do
      [ "dona.secreta@example.com", "ninguem@example.com" ].each do |email|
        visit new_admin_password_path
        expect(page).to have_css("h1", text: "Esqueci minha senha", wait: 10)
        fill_in "E-mail", with: email
        click_button "Enviar instruções"

        expect(page).to have_current_path(new_admin_session_path, wait: 10)
        expect(page).to have_text(I18n.t("admin.passwords.create.instructions_sent"))
      end
    end
  end

  describe "verificação em duas etapas" do
    it "mostra o campo de código com a dica e o formato de código de uma vez" do
      admin = create(:admin, :with_two_factor_enabled)
      visit new_admin_session_path
      fill_in "E-mail", with: admin.email_address
      fill_in "Senha", with: AdminCredentials::VALID_PASSWORD
      click_button "Entrar"

      expect(page).to have_current_path(new_admin_two_factor_authentication_path, wait: 10)
      expect(page).to have_text("6 dígitos do app, ou um código de recuperação.")
      expect(find_field("Código")[:placeholder]).to eq("000000")
      expect(find_field("Código")[:autocomplete]).to eq("one-time-code")
    end
  end
end
