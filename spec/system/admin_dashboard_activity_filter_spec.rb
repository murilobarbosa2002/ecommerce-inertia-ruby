require "rails_helper"

# Filtro da atividade recente do Painel num Chromium real: os atalhos Hoje e
# Ontem usam o dia do navegador (o relógio da máquina, não o fuso do Rails, que
# é UTC), e o filtro roda no servidor: o jsdom não reproduz esse caminho.
RSpec.describe "Atividade recente do Painel", type: :system do
  let!(:target) { create(:admin, email_address: "alvo@example.com") }

  before do
    create(:audit_event, event_type: :account_locked, admin: target,
                         created_at: Time.now.beginning_of_day + 1.minute)
    create(:audit_event, event_type: :account_unlocked, admin: target, performed_by_admin: target,
                         created_at: Time.now.beginning_of_day - 12.hours)
    sign_in_as_admin(permissions: %w[view_audit_log])
    visit root_path
    expect(page).to have_css("main#main-content h1", wait: 10)
  end

  it "mostra os dois eventos sem filtro" do
    expect(page).to have_text("alvo@example.com teve a conta bloqueada")
    expect(page).to have_text("alvo@example.com teve a conta desbloqueada")
  end

  it "Hoje deixa só o evento de hoje, Ontem só o de ontem, e Limpar volta aos dois" do
    click_button "Filtros"
    click_button "Hoje"

    expect(page).to have_text("teve a conta bloqueada", wait: 10)
    expect(page).to have_no_text("teve a conta desbloqueada")
    expect(page).to have_css("button[aria-pressed='true']", text: "Hoje")

    click_button "Ontem"

    expect(page).to have_text("teve a conta desbloqueada", wait: 10)
    expect(page).to have_no_text("teve a conta bloqueada")

    click_button "Limpar filtros"

    expect(page).to have_text("teve a conta bloqueada", wait: 10)
    expect(page).to have_text("teve a conta desbloqueada")
  end

  it "sem nenhum tipo marcado mostra o vazio dos filtros e Limpar filtros traz os eventos de volta" do
    click_button "Filtros"
    [ "Conta bloqueada", "Conta desbloqueada", "Configurações da loja alteradas" ].each do |label|
      find("label", text: label).click
    end
    find("body").send_keys(:escape)

    expect(page).to have_text("Nenhuma atividade com esses filtros", wait: 10)

    click_button "Limpar filtros"

    expect(page).to have_text("teve a conta bloqueada", wait: 10)
  end
end
