require "rails_helper"

# Responsividade do painel num Chromium real, com dados longos de propósito
# (nome, e-mail e papel compridos): defeito de layout só aparece com dado
# real. O e-mail longo sem espaço no feed de atividade estourava a largura do
# Painel no celular (docs/bugs/code-structure.md).
RSpec.describe "Responsividade do painel", type: :system do
  let(:long_role) { create(:role, name: "Suporte ao cliente nível dois") }
  let!(:other_admin) do
    create(:admin, :with_two_factor_enabled, role: long_role, first_name: "Funcionário",
      last_name: "Sobrenome Comprido Exemplo", email_address: "funcionario.com.email.longo@empresa-exemplo.com.br")
  end

  before do
    sign_in_as_admin(
      permissions: %w[manage_admins manage_roles view_audit_log manage_store_settings reset_two_factor],
      first_name: "Maria Aparecida", last_name: "dos Santos Oliveira Albuquerque"
    )
    create(:audit_event, event_type: :store_settings_updated, performed_by_admin: other_admin)
  end

  def horizontal_overflow
    page.evaluate_script("document.documentElement.scrollWidth - document.documentElement.clientWidth")
  end

  def border_width(selector)
    page.evaluate_script("getComputedStyle(document.querySelector(#{selector.to_json})).borderTopWidth")
  end

  it "nenhuma tela tem rolagem horizontal a 320px" do
    resize_viewport(320, 900)
    paths = [
      root_path, admin_admins_path, new_admin_admin_path, edit_admin_admin_path(other_admin),
      admin_roles_path, admin_roles_path(roles_open: "new"), admin_roles_path(roles_open: long_role.id),
      admin_audit_events_path, admin_profile_path, edit_admin_store_setting_path
    ]

    overflowing = paths.filter_map do |path|
      visit path
      expect(page).to have_css("main#main-content")
      overflow = horizontal_overflow
      "#{path}: #{overflow}px" if overflow.positive?
    end

    expect(overflowing).to be_empty
  end

  it "no celular o breadcrumb mostra só a página atual; em tela larga, o caminho todo" do
    visit admin_admins_path

    resize_viewport(320, 900)
    within("nav[aria-label='Você está em']") do
      expect(page).to have_text("Admins")
      expect(page).to have_no_text("Administração")
    end

    resize_viewport(1024, 900)
    within("nav[aria-label='Você está em']") do
      expect(page).to have_text("Administração")
      expect(page).to have_text("Admins")
    end
  end

  it "ações com texto soltas no conteúdo têm borda (não parecem texto solto)" do
    visit new_admin_admin_path
    expect(page).to have_button("Gerar senha")
    expect(border_width("form button[type='button']:not([aria-label])")).not_to eq("0px")

    visit edit_admin_admin_path(other_admin)
    reset_button = find_button("Resetar 2FA")
    expect(page.evaluate_script("getComputedStyle(arguments[0]).borderTopWidth", reset_button)).not_to eq("0px")
  end

  it "o valor longo do select fica numa linha, alinhado à esquerda" do
    resize_viewport(320, 900)
    visit edit_admin_admin_path(other_admin)

    value = find("button[role='combobox']", text: "Suporte ao cliente nível dois").find("span", match: :first)
    style = page.evaluate_script(
      "(el => { const s = getComputedStyle(el); return [s.textAlign, s.whiteSpace, el.getBoundingClientRect().height]; })(arguments[0])",
      value
    )

    expect(style[0]).to eq("left")
    expect(style[1]).to eq("nowrap")
    expect(style[2]).to be < 30
  end
end
