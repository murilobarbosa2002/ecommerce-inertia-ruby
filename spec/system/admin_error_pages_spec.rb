require "rails_helper"

# Páginas 404 e 403 do painel (docs/adr/0058) num Chromium real: ficam dentro
# do layout do painel, o título recebe o foco, o numeral acompanha o mouse e a
# página nunca traz detalhe técnico. Foco, status HTTP e o movimento do numeral
# só existem num navegador de verdade.
RSpec.describe "Páginas de erro do painel", type: :system do
  let(:permissions) { %w[manage_admins] }

  def mouse
    page.driver.browser.mouse
  end

  def numeral_left
    page.evaluate_script("Math.round(document.querySelector('.error-numeral').getBoundingClientRect().left)")
  end

  def wait_until(timeout: 5)
    deadline = Process.clock_gettime(Process::CLOCK_MONOTONIC) + timeout
    loop do
      return true if yield
      return false if Process.clock_gettime(Process::CLOCK_MONOTONIC) > deadline

      sleep 0.05
    end
  end

  context "404" do
    before do
      sign_in_as_admin(permissions: permissions)
      visit "/admin/nao-existe"
      expect(page).to have_css("h1", text: "Página não encontrada", wait: 10)
    end

    it "fica dentro do painel (menu e barra) e responde com status 404" do
      expect(page.status_code).to eq(404)
      expect(page).to have_css("aside")
      expect(page).to have_css("header")
      expect(page).to have_css("main#main-content h1")
    end

    it "o título da página recebe o foco" do
      expect(wait_until { page.evaluate_script("document.activeElement.tagName") == "H1" }).to be(true)
    end

    it "sugere só as telas que a permissão da conta abre" do
      within("main#main-content") do
        expect(page).to have_link("Painel")
        expect(page).to have_link("Admins")
        expect(page).to have_no_link("Papéis")
        expect(page).to have_no_link("Auditoria")
      end
    end

    it "Ir para o painel leva ao dashboard" do
      click_link "Ir para o painel"

      expect(page).to have_current_path(root_path, wait: 10)
    end

    it "Voltar volta para a página anterior" do
      visit admin_admins_path
      expect(page).to have_css("h1", text: "Admins", wait: 10)
      visit "/admin/nao-existe"
      expect(page).to have_css("h1", text: "Página não encontrada", wait: 10)

      click_button "Voltar"

      expect(page).to have_current_path(admin_admins_path, wait: 10)
    end

    it "não mostra detalhe técnico" do
      expect(page.text).not_to match(/RecordNotFound|ActiveRecord|app\/controllers|\.rb:\d+|Traceback/)
    end

    it "o numeral é decorativo e acompanha o mouse" do
      expect(page).to have_css(".error-numeral[aria-hidden='true']", text: "404", visible: :all)
      center = numeral_left

      mouse.move(x: 1190, y: 400)

      expect(wait_until { numeral_left > center }).to be(true)
    end
  end

  context "404 de um registro que não existe" do
    it "mostra a página 404 do painel" do
      sign_in_as_admin(permissions: permissions)

      visit edit_admin_admin_path(0)

      expect(page).to have_css("h1", text: "Página não encontrada", wait: 10)
      expect(page.status_code).to eq(404)
    end
  end

  context "404 com movimento reduzido" do
    it "o numeral fica parado" do
      sign_in_as_admin(permissions: permissions)
      emulate_media(reduced_motion: true)
      visit "/admin/nao-existe"
      expect(page).to have_css("h1", text: "Página não encontrada", wait: 10)
      before = numeral_left

      mouse.move(x: 1190, y: 400)
      sleep 0.6

      expect(numeral_left).to eq(before)
    end
  end

  context "403" do
    let(:permissions) { [] }

    before do
      sign_in_as_admin(permissions: permissions)
      visit admin_roles_path
      expect(page).to have_css("h1", text: "Você não tem acesso a esta tela", wait: 10)
    end

    it "mostra a permissão exigida, dentro do painel, com status 403" do
      expect(page.status_code).to eq(403)
      expect(page).to have_css("aside")
      expect(page).to have_css("code", text: "manage_roles")
      expect(page).to have_text("Permissão necessária")
    end

    it "o título recebe o foco e não sugere nenhuma tela" do
      expect(wait_until { page.evaluate_script("document.activeElement.tagName") == "H1" }).to be(true)
      expect(page).to have_no_text("Talvez você procure:")
    end

    it "não revela se existe um registro: o mesmo 403 com ou sem ele" do
      visit edit_admin_admin_path(create(:admin))
      expect(page).to have_css("code", text: "manage_admins", wait: 10)
      expect(page.status_code).to eq(403)

      visit edit_admin_admin_path(0)
      expect(page).to have_css("code", text: "manage_admins", wait: 10)
      expect(page.status_code).to eq(403)
    end

    it "Ir para o painel leva ao dashboard" do
      click_link "Ir para o painel"

      expect(page).to have_current_path(root_path, wait: 10)
    end
  end

  context "sem estar logado" do
    it "um endereço desconhecido leva ao login, sem mostrar o 404" do
      visit "/admin/nao-existe"

      expect(page).to have_current_path(new_admin_session_path, wait: 10)
      expect(page).to have_no_text("Página não encontrada")
    end
  end
end
