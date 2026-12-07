require "rails_helper"

# Drawer de detalhe ao clicar numa linha da DataTable, no desktop
# (docs/adr/0051), num Chromium real: o painel lateral de 400px à direita, o foco
# de volta à linha e o clique numa ação que não o abre dependem de layout e foco
# que o jsdom não reproduz.
RSpec.describe "Detalhe da linha na tabela", type: :system do
  before do
    sign_in_as_admin(permissions: %w[manage_admins reset_two_factor])
    create(:admin, first_name: "Maria", last_name: "Souza", email_address: "maria@example.com")
    visit admin_admins_path
    expect(page).to have_css("tbody tr", minimum: 2, wait: 10)
  end

  def row_for(text)
    find("tbody tr", text: text)
  end

  it "clicar na linha abre o painel lateral de 400px, ancorado à direita, com o detalhe" do
    row_for("maria@example.com").click

    expect(page).to have_css("[role=dialog][data-drawer-placement=side]", wait: 5)
    sleep 0.7
    panel = page.evaluate_script(<<~JS)
      (() => {
        const r = document.querySelector("[role=dialog]").getBoundingClientRect();
        return { width: Math.round(r.width), right: Math.round(r.right), viewport: window.innerWidth };
      })()
    JS

    expect(panel["width"]).to eq(400)
    expect(panel["right"]).to be >= panel["viewport"] - 20
    within("[role=dialog]") { expect(page).to have_text("maria@example.com") }
  end

  it "a linha aberta fica destacada e Esc fecha o painel devolvendo o foco à linha" do
    row_for("maria@example.com").click
    expect(page).to have_css("[role=dialog]", wait: 5)
    expect(page).to have_css("tbody tr[data-selected=true]", visible: :all)

    press_key(:Escape)

    expect(page).to have_no_css("[role=dialog]", wait: 5)
    expect(page).to have_css("tbody tr[data-selected=false]:focus", text: "maria@example.com")
  end

  it "Enter na linha focada abre o detalhe" do
    page.execute_script("document.querySelector('tbody tr').focus()")
    press_key(:Enter)

    expect(page).to have_css("[role=dialog]", wait: 5)
  end

  it "a linha não tem botão de menu de ações; as ações ficam no detalhe" do
    expect(row_for("maria@example.com")).to have_no_css("button[aria-haspopup=menu]")

    row_for("maria@example.com").click

    expect(page).to have_css("[role=dialog] a", text: "Editar", wait: 5)
  end
end
