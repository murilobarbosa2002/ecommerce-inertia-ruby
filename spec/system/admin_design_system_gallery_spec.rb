require "rails_helper"

# A galeria precisa abrir pelo menu, carregar o chunk sob demanda e renderizar
# os componentes reais num Chromium real (docs/adr/0049, docs/adr/0050).
RSpec.describe "Galeria de design do painel", type: :system do
  before { sign_in_as_admin }

  it "abre pelo item do menu e mostra as entradas da galeria" do
    click_link "Design system"

    expect(page).to have_current_path(admin_design_system_path)
    expect(page).to have_css("h3", text: "Cores", wait: 10)
    expect(page).to have_css("h3", text: "Botão")
    expect(page).to have_css("h3", text: "Abas")
  end

  it "mostra o contraste calculado dos tokens" do
    visit admin_design_system_path

    expect(page).to have_css("caption", text: "Tema claro", wait: 10)
    expect(page).to have_css("caption", text: "Tema escuro")
    expect(page).to have_text(/\d+,\d{2}:1/)
  end

  it "abre o diálogo e o menu suspenso das entradas interativas" do
    visit admin_design_system_path
    expect(page).to have_css("h3", text: "Diálogo", exact_text: true, wait: 10)

    within("#gallery-dialog") { click_button "Abrir" }
    expect(page).to have_css("[role=dialog]", text: "Título do diálogo")
    within("[role=dialog]") { click_button "Concluir" }
    expect(page).to have_no_css("[role=dialog]")

    find("#gallery-dropdown-menu button[aria-label='Ações do item']").click
    expect(page).to have_css("[role=menuitem]", text: "Editar")
  end
end
