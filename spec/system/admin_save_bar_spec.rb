require "rails_helper"

# Barra de salvar no fim do formulário (docs/adr/0046, DESIGN.md seção 4) num
# Chromium real: ela nunca pode cobrir o último campo, o que depende de layout
# e rolagem que o jsdom não calcula.
RSpec.describe "Barra de salvar", type: :system do
  before do
    sign_in_as_admin
    visit admin_design_system_path
    expect(page).to have_css("[data-save-bar-demo]", wait: 10)
  end

  def rect(js_target)
    page.evaluate_script(<<~JS)
      (() => {
        const r = #{js_target}.getBoundingClientRect();
        return { top: r.top, bottom: r.bottom };
      })()
    JS
  end

  it "mostra 'Tudo salvo' e o botão desabilitado sem alterações" do
    within("[data-save-bar-demo]") do
      expect(page).to have_css("[role=status]", text: "Tudo salvo")
      expect(page).to have_button("Salvar", disabled: true)
    end
  end

  it "digitar avisa 'Alterações não salvas' e habilita o salvar" do
    within("[data-save-bar-demo]") do
      fill_in "Primeiro campo", with: "abc"

      expect(page).to have_css("[role=status]", text: "Alterações não salvas")
      expect(page).to have_button("Salvar", disabled: false)
    end
  end

  it "fica grudada na base da área rolável mesmo sem rolar (sticky, não fixa na janela)" do
    page.execute_script("document.querySelector('[data-save-bar-demo]').scrollTop = 0")
    container = rect("document.querySelector('[data-save-bar-demo]')")
    bar = rect("document.querySelector('[data-save-bar-demo] [role=region]')")

    expect(bar["bottom"]).to be <= container["bottom"] + 0.5
    expect(bar["top"]).to be >= container["top"]
  end

  it "ao rolar até o fim, a barra fica abaixo do último campo, sem cobri-lo" do
    page.execute_script("document.querySelector('[data-save-bar-demo]').scrollTop = 99999")
    sleep 0.2

    last_field = rect("document.getElementById('gallery-save-four')")
    bar = rect("document.querySelector('[data-save-bar-demo] [role=region]')")

    expect(last_field["bottom"]).to be <= bar["top"] + 0.5
  end

  it "salvar volta ao estado 'Tudo salvo'" do
    within("[data-save-bar-demo]") do
      fill_in "Primeiro campo", with: "abc"
      click_button "Salvar"

      expect(page).to have_css("[role=status]", text: "Tudo salvo", wait: 5)
    end
  end
end
