require "rails_helper"

# Chip de filtro com popover de opções (docs/adr/0046, DESIGN.md seção 7) num
# Chromium real: a contagem aparece no chip e Esc devolve o foco ao chip, que
# só um navegador de verdade prova (o jsdom não move o foco como o Radix).
RSpec.describe "Chip e popover de filtro", type: :system do
  before do
    sign_in_as_admin
    visit admin_design_system_path
    expect(page).to have_css("#gallery-filter-popover", wait: 10)
  end

  def chip
    find("#gallery-filter-popover button[data-active]", text: /\APapel\s*1\z/)
  end

  it "marcar uma opção atualiza a contagem do chip e Limpar a zera" do
    chip.click
    find("label", text: "Proprietário").click

    expect(page).to have_css("#gallery-filter-popover button[data-active=true]", text: /\APapel\s*2\z/)

    click_button "Limpar"

    expect(page).to have_css("#gallery-filter-popover button[data-active=false]", text: /\APapel\z/, count: 2)
  end

  it "Esc fecha o popover e devolve o foco ao chip" do
    chip.click
    expect(page).to have_css("[role=dialog]", text: "Limpar")

    press_key(:Escape)

    expect(page).to have_no_css("[role=dialog]")
    expect(page).to have_css("#gallery-filter-popover button[data-active]:focus", text: /\APapel\s*1\z/)
  end
end
