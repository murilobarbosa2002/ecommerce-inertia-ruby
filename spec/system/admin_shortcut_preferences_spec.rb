require "rails_helper"

# Atalhos de teclado personalizados por conta (docs/adr/0055) num Chromium
# real: o diálogo do card "Atalhos" salva as páginas fixadas e a tecla de cada
# uma na conta, e o card mostra as teclas salvas depois de recarregar.
RSpec.describe "Preferências de atalhos do painel", type: :system do
  let!(:admin) { sign_in_as_admin(permissions: %w[manage_admins manage_roles]) }

  before do
    visit root_path
    expect(page).to have_css("main#main-content h1", wait: 10)
  end

  def shortcut_keys
    page.all("[data-shortcut-key]", visible: :all).map { |element| element.text(:all).strip }
  end

  # O menu lateral também tem links "Admins" e "Papéis": as checagens do card
  # ficam dentro dele.
  def shortcuts_card
    find(:xpath, "//h2[normalize-space()='Atalhos']/ancestor::div[contains(@class, 'overflow-hidden')][1]")
  end

  def key_field(name)
    find("input[aria-label='Tecla do atalho de #{name}']")
  end

  def page_checkbox(key)
    find("button[role=checkbox]##{'quick-action-' + key}")
  end

  def open_dialog
    find("button[aria-label='Configurar atalhos']").click
    expect(page).to have_css("[role=dialog]", wait: 5)
  end

  def save_dialog
    within("[role=dialog]") { click_button "Salvar" }
    expect(page).to have_no_css("[role=dialog]", wait: 10)
  end

  it "mostra as teclas padrão das páginas fixadas por padrão" do
    expect(page).to have_css("[data-shortcut-key]", wait: 5)

    expect(shortcut_keys).to eq([ "N A", "N P" ])
  end

  it "troca a tecla de uma página e a conta guarda a sequência com o prefixo" do
    open_dialog
    key_field("Novo admin").fill_in with: "x"
    save_dialog

    expect(page).to have_css("[data-shortcut-key]", text: "N X", wait: 10)
    expect(admin.reload.shortcut_bindings).to include("new_admin" => "n x")
    visit root_path
    expect(page).to have_css("[data-shortcut-key]", text: "N X", wait: 10)
  end

  it "fixa uma página nova com a tecla escolhida e tirar a página tira a tecla" do
    open_dialog
    page_checkbox("admins").click
    key_field("Admins").fill_in with: "m"
    save_dialog

    expect(shortcuts_card).to have_link("Admins", wait: 10)
    expect(shortcuts_card).to have_css("[data-shortcut-key]", text: "G M")
    expect(admin.reload.shortcut_bindings["admins"]).to eq("g m")

    open_dialog
    page_checkbox("admins").click
    save_dialog

    expect(shortcuts_card).to have_no_link("Admins", wait: 10)
    expect(admin.reload.shortcut_bindings).not_to have_key("admins")
  end

  it "recusa duas páginas com a mesma tecla antes de salvar" do
    open_dialog
    key_field("Novo papel").fill_in with: "a"

    within("[role=dialog]") do
      expect(page).to have_css("[role=alert]", text: "Duas páginas estão com a mesma tecla")
      expect(page).to have_button("Salvar", disabled: true)
    end
  end

  it "desativar os atalhos esconde as teclas do card e fica salvo na conta" do
    open_dialog
    within("[role=dialog]") { find("button[role=switch]").click }
    save_dialog

    expect(page).to have_no_css("[data-shortcut-key]", wait: 10)
    expect(admin.reload.keyboard_shortcuts_enabled).to be(false)
  end
end
