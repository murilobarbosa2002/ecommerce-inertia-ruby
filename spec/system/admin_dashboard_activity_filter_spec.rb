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

  it "mostra os dois eventos sem filtro, com o e-mail em destaque e a data em mono" do
    expect(page).to have_text("alvo@example.com teve a conta bloqueada")
    expect(page).to have_text("alvo@example.com teve a conta desbloqueada")
    expect(page).to have_css("li b", text: "alvo@example.com", count: 2)
    expect(page).to have_css("li time", text: /\A(Hoje|Ontem) · \d{2}:\d{2}\z/, count: 2)
  end

  def day_of(time) = Date.new(time.year, time.month, time.day)

  it "Hoje deixa só o evento de hoje, Ontem só o de ontem, 1 semana os dois, e Limpar volta ao começo" do
    click_button "Filtros"
    click_button "Hoje"

    expect(page).to have_text("teve a conta bloqueada", wait: 10)
    expect(page).to have_no_text("teve a conta desbloqueada")

    click_button "Ontem"

    expect(page).to have_text("teve a conta desbloqueada", wait: 10)
    expect(page).to have_no_text("teve a conta bloqueada")

    click_button "1 semana"

    expect(page).to have_text("teve a conta bloqueada", wait: 10)
    expect(page).to have_text("teve a conta desbloqueada")

    click_button "Limpar"
    find("button[aria-label='Tipo de evento: Todos os tipos']").click
    find("label", text: "Conta desbloqueada", exact_text: true).click

    expect(page).to have_text("teve a conta desbloqueada", wait: 10)
    expect(page).to have_no_text("teve a conta bloqueada")
  end

  it "datas escolhidas filtram o período personalizado" do
    click_button "Filtros"
    find_field("De").set(day_of(Time.now - 1.day))
    find_field("Até").set(day_of(Time.now - 1.day))

    expect(page).to have_text("teve a conta desbloqueada", wait: 10)
    expect(page).to have_no_text("teve a conta bloqueada")
  end

  it "um tipo sem eventos mostra o vazio dos filtros e Limpar filtros traz os eventos de volta" do
    click_button "Filtros"
    find("button[aria-label='Tipo de evento: Todos os tipos']").click
    find("label", text: "Configurações da loja alteradas", exact_text: true).click
    expect(page).to have_css("button[role='checkbox'][aria-checked='true']")
    page.send_keys(:escape)
    page.send_keys(:escape)

    expect(page).to have_text("Nenhuma atividade com esses filtros", wait: 10)

    click_button "Limpar filtros"

    expect(page).to have_text("teve a conta bloqueada", wait: 10)
  end
end
