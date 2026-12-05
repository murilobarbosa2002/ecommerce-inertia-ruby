require "rails_helper"

# Cabeçalho hero do Painel num Chromium real: saudação pelo nome e pela hora do
# navegador, data no eyebrow, subtítulo pela contagem de logins com falha e o
# botão "Novo admin" por permissão. A hora vem do relógio do navegador, que o
# jsdom não reproduz de ponta a ponta com o layout persistente e as props do
# servidor.
RSpec.describe "Cabeçalho do Painel", type: :system do
  GREETING = /\A(Bom dia|Boa tarde|Boa noite), /

  def header
    find("header[class*='header-beam'], main header", match: :first)
  end

  context "com as permissões de criar admin e ver a auditoria" do
    before do
      create_list(:audit_event, 3, event_type: :login_failed, created_at: 1.day.ago)
      @admin = sign_in_as_admin(permissions: %w[manage_admins view_audit_log])
      visit root_path
      expect(page).to have_css("main#main-content h1", wait: 10)
    end

    it "saúda pelo primeiro nome, mostra a data e conta os logins com falha" do
      within(header) do
        expect(find("h1").text).to match(GREETING)
        expect(find("h1").text).to end_with(@admin.first_name)
        expect(page).to have_css("[data-page-header-meta] time")
        expect(page).to have_text("3 logins com falha nos últimos 7 dias para revisar.")
      end
    end

    it "mostra o botão Novo admin e ele leva ao formulário" do
      within(header) { click_link "Novo admin" }

      expect(page).to have_current_path(new_admin_admin_path)
    end
  end

  context "sem nenhuma permissão" do
    before do
      sign_in_as_admin
      visit root_path
      expect(page).to have_css("main#main-content h1", wait: 10)
    end

    it "mantém o subtítulo neutro e não mostra o botão Novo admin no cabeçalho" do
      within(header) do
        expect(page).to have_text("Visão geral da operação e atalhos mais usados.")
        expect(page).to have_no_link("Novo admin")
      end
    end
  end
end
