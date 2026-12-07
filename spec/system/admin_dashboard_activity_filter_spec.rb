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

  def pick_date(label, time)
    find("button[aria-label^='#{label}:']").click
    find("td[data-day='#{time.strftime("%Y-%m-%d")}'] button").click
    expect(page).to have_no_css("td[data-day]")
  end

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
    yesterday = Time.now - 1.day
    click_button "Filtros"
    pick_date("De", yesterday)
    pick_date("Até", yesterday)

    expect(page).to have_text("teve a conta desbloqueada", wait: 10)
    expect(page).to have_no_text("teve a conta bloqueada")
  end

  it "o calendário tem a mesma altura em todos os meses, sem o painel pular de lado" do
    click_button "Filtros"
    find("button[aria-label^='De:']").click
    heights = 4.times.map do
      height = page.evaluate_script("document.querySelector('[data-radix-popper-content-wrapper] table').getBoundingClientRect().height").round
      find("button[aria-label='Go to the Next Month'], button[aria-label*='róximo']", match: :first).click
      height
    end

    expect(heights.uniq.size).to eq(1)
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

  it "pagina de 6 em 6 e a página seguinte mostra o resto" do
    create_list(:audit_event, 6, event_type: :account_locked, admin: target, created_at: Time.now.beginning_of_day + 2.minutes)
    visit root_path

    expect(page).to have_text("Página 1 de 2", wait: 10)
    expect(page).to have_css("main li time", count: 6)

    click_button "Próxima"

    expect(page).to have_text("Página 2 de 2", wait: 10)
    expect(page).to have_css("main li time", count: 2)
  end
end
