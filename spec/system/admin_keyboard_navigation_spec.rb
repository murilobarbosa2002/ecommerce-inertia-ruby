require "rails_helper"

# Navegação por teclado no painel, num Chromium real. Teste de unidade com
# Inertia simulado não pega isto: o PanelLayout é renderizado dentro de cada
# página e remonta a cada navegação — comportamento que só aparece com o
# Inertia de verdade trocando de página (docs/bugs/code-structure.md).
RSpec.describe "Navegação por teclado no painel", type: :system do
  let(:role) do
    create(:role).tap do |role|
      %w[manage_admins manage_roles].each { |key| role.permissions << create(:permission, key: key) }
    end
  end
  let(:admin) { create(:admin, :with_two_factor_enabled, role: role) }

  def sign_in
    visit new_admin_session_path
    fill_in "E-mail", with: admin.email_address
    fill_in "Senha", with: AdminCredentials::VALID_PASSWORD
    click_button "Entrar"
    fill_in "Código", with: ROTP::TOTP.new(admin.otp_secret).now
    click_button "Verificar"
    expect(page).to have_content("Painel")
  end

  def active_element_id
    page.evaluate_script("document.activeElement.id")
  end

  def press(key)
    page.driver.browser.keyboard.type(key)
  end

  before { sign_in }

  it "o primeiro Tab mostra o link de pular, e Enter leva ao conteúdo principal" do
    page.execute_script("document.activeElement.blur()")

    press(:Tab)
    expect(page).to have_css("a:focus", text: "Pular para o conteúdo", visible: true)

    press(:Enter)
    expect(active_element_id).to eq("main-content")
  end

  it "trocar de página pela navegação leva o foco ao conteúdo principal" do
    click_link "Admins"
    expect(page).to have_current_path(admin_admins_path)

    expect(active_element_id).to eq("main-content")
  end

  it "voltar no histórico pra outra página leva o foco ao conteúdo principal" do
    click_link "Admins"
    expect(page).to have_current_path(admin_admins_path)
    click_link "Papéis"
    expect(page).to have_current_path(admin_roles_path)

    page.go_back

    expect(page).to have_current_path(admin_admins_path)
    expect(active_element_id).to eq("main-content")
  end

  it "digitar na busca da tabela mantém o foco no campo" do
    click_link "Admins"
    search = find_field(placeholder: "Buscar por nome, e-mail ou papel...")
    search.click

    search.send_keys("adm")

    expect(page).to have_current_path(/admins_search=adm/)
    expect(page.evaluate_script("document.activeElement === document.querySelector('input[placeholder^=\"Buscar\"]')")).to be(true)
  end
end
