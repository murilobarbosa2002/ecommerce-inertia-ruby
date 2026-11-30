require "rails_helper"

# Troca de tema por revelação circular (View Transitions) num Chromium real
# (docs/adr/0046, DESIGN.md seção 9). Teste de unidade com a API simulada não
# prova que o navegador roda a transição de verdade nem que o anel é removido.
RSpec.describe "Troca de tema do painel", type: :system do
  before { sign_in_as_admin }

  it "alterna o tema, persiste a escolha e não deixa o anel de luz para trás" do
    find("[data-theme-toggle]").click

    expect(page).to have_css("html.dark", wait: 5)
    expect(page.evaluate_script("localStorage.getItem('theme')")).to eq("dark")
    expect(page).to have_no_css("[data-theme-ring]", visible: :all, wait: 5)
  end

  it "volta ao tema claro no segundo clique, depois de a primeira transição terminar" do
    find("[data-theme-toggle]").click
    expect(page).to have_css("html.dark", wait: 5)
    expect(page).to have_no_css("[data-theme-ring]", visible: :all, wait: 5)

    find("[data-theme-toggle]").click

    expect(page).to have_no_css("html.dark", wait: 5)
    expect(page.evaluate_script("localStorage.getItem('theme')")).to eq("light")
  end
end
