require "rails_helper"

# Navegação por teclado no painel, num Chromium real. Teste de unidade com
# Inertia simulado não pega isto: o PanelLayout é renderizado dentro de cada
# página e remonta a cada navegação — comportamento que só aparece com o
# Inertia de verdade trocando de página (docs/bugs/code-structure.md).
RSpec.describe "Navegação por teclado no painel", type: :system do
  before { sign_in_as_admin(permissions: %w[manage_admins manage_roles]) }

  it "o primeiro Tab mostra o link de pular, e Enter leva ao conteúdo principal" do
    page.execute_script("document.activeElement.blur()")

    press_key(:Tab)
    expect(page).to have_css("a:focus", text: "Pular para o conteúdo", visible: true)

    press_key(:Enter)
    expect(focused_element_id).to eq("main-content")
  end

  it "trocar de página pela navegação leva o foco ao conteúdo principal" do
    click_link "Admins"
    expect(page).to have_current_path(admin_admins_path)

    expect(focused_element_id).to eq("main-content")
  end

  it "voltar no histórico pra outra página leva o foco ao conteúdo principal" do
    click_link "Admins"
    expect(page).to have_current_path(admin_admins_path)
    click_link "Papéis"
    expect(page).to have_current_path(admin_roles_path)

    page.go_back

    expect(page).to have_current_path(admin_admins_path)
    expect(focused_element_id).to eq("main-content")
  end

  it "digitar na busca da tabela mantém o foco no campo" do
    click_link "Admins"
    search = find_field(placeholder: "Buscar por nome, e-mail ou papel...")
    search.click

    search.send_keys("adm")

    # A busca espera 300ms parados antes de pedir (debounce) e a requisição do
    # Inertia leva mais que os 2s padrão numa máquina sem GPU (o CI).
    expect(page).to have_current_path(/admins_search=adm/, wait: 10)
    expect(page.evaluate_script("document.activeElement === document.querySelector('input[placeholder^=\"Buscar\"]')")).to be(true)
  end
end
