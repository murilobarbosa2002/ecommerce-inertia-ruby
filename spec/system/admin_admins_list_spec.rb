require "rails_helper"

# Lista de admins num Chromium real: abas e filtros rodam no servidor, e o
# detalhe aberto vive na URL (?admins_open=ID), com a atividade recente só
# para quem tem view_audit_log. O jsdom não reproduz a navegação do Inertia.
RSpec.describe "Lista de admins", type: :system do
  let!(:viewer) { sign_in_as_admin(permissions: %w[manage_admins view_audit_log]) }
  let!(:bloqueada) do
    create(:admin, first_name: "Beatriz", last_name: "Nunes", email_address: "beatriz@example.com",
                   locked_at: Time.current, failed_login_attempts: 5)
  end
  let!(:maria) do
    create(:admin, :with_two_factor_enabled, first_name: "Maria", last_name: "Costa", email_address: "maria@example.com")
  end

  before do
    create(:audit_event, event_type: :login_succeeded, admin: maria, created_at: 3.hours.ago)
    visit admin_admins_path
    expect(page).to have_css("tbody tr", minimum: 3, wait: 10)
  end

  it "mostra 2FA, selo de bloqueada e último acesso (nunca, para quem não entrou)" do
    within(find("tbody tr", text: "maria@example.com")) do
      expect(page).to have_text("Ativo")
      expect(page).to have_text("há 3 h")
    end
    within(find("tbody tr", text: "beatriz@example.com")) do
      expect(page).to have_text("Bloqueada")
      expect(page).to have_text("Pendente")
      expect(page).to have_text("Nunca")
    end
  end

  it "as abas filtram no servidor e mostram a contagem sobre todos os admins" do
    expect(find("[role=tab]", text: "Todos")).to have_text("3")
    expect(find("[role=tab]", text: "Bloqueados")).to have_text("1")

    find("[role=tab]", text: "Bloqueados").click

    expect(page).to have_css("tbody tr", count: 1, wait: 10)
    expect(page).to have_text("beatriz@example.com")
    expect(page).to have_no_text("maria@example.com")
    expect(find("[role=tab]", text: "Todos")).to have_text("3")
    expect(page).to have_text("1 de 3")
  end

  it "sem resultado o vazio oferece Limpar filtros, que zera aba, filtros e busca" do
    find("[role=tab]", text: "Bloqueados").click
    fill_in placeholder: "Buscar por nome, e-mail ou papel...", with: "nada-que-exista"

    expect(page).to have_button("Limpar filtros", wait: 10)
    click_button "Limpar filtros"

    expect(page).to have_css("tbody tr", minimum: 3, wait: 10)
  end

  it "abrir o detalhe põe admins_open na URL, mostra a atividade e recarregar mantém aberto" do
    find("tbody tr", text: "maria@example.com").click

    expect(page).to have_current_path(/admins_open=#{maria.id}/, wait: 10)
    within("[role=dialog]") do
      expect(page).to have_text(/atividade/i)
      expect(page).to have_text("Login bem-sucedido", wait: 10)
    end

    visit current_url
    expect(page).to have_css("[role=dialog]", text: "maria@example.com", wait: 10)
    expect(page).to have_text("Login bem-sucedido")
  end

  it "fechar o detalhe tira admins_open da URL" do
    find("tbody tr", text: "maria@example.com").click
    expect(page).to have_current_path(/admins_open=/, wait: 10)

    page.send_keys(:escape)

    expect(page).to have_no_css("[role=dialog]", wait: 10)
    expect(page).to have_no_current_path(/admins_open=#{maria.id}/)
  end
end

RSpec.describe "Detalhe do admin sem view_audit_log", type: :system do
  it "não mostra a atividade recente" do
    sign_in_as_admin(permissions: %w[manage_admins])
    alvo = create(:admin, first_name: "Caio", last_name: "Prado", email_address: "caio@example.com")
    create(:audit_event, event_type: :login_succeeded, admin: alvo, created_at: 1.hour.ago)
    visit admin_admins_path
    expect(page).to have_css("tbody tr", minimum: 2, wait: 10)

    find("tbody tr", text: "caio@example.com").click

    expect(page).to have_css("[role=dialog]", text: "caio@example.com", wait: 10)
    within("[role=dialog]") do
      expect(page).to have_no_text(/atividade/i)
      expect(page).to have_no_text("Login bem-sucedido")
    end
  end
end
