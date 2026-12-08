require "rails_helper"

# Linha do tempo de auditoria num Chromium real: o registro aberto vive na URL
# (?audit_open=KEY), o detalhe é um painel ao lado no desktop, e a mudança de
# registro (PaperTrail) mostra o diff com o celular sempre oculto. O jsdom não
# reproduz a navegação do Inertia nem o layout.
RSpec.describe "Linha do tempo de auditoria", type: :system do
  let!(:viewer) { sign_in_as_admin(permissions: %w[view_audit_log manage_roles]) }
  let!(:role) { create(:role, name: "suporte") }

  before do
    PaperTrail.request(whodunnit: viewer.id.to_s) do
      role.update!(name: "suporte n2", change_reason: "Renomeado")
    end
    AuditEvent.delete_all
    create(:audit_event, event_type: :login_succeeded, performed_by_admin: viewer, admin: viewer,
                         ip_address: "203.0.113.9", user_agent: "Mozilla/5.0 Teste")
    visit admin_audit_events_path
    expect(page).to have_css("h1", text: "Log de auditoria", wait: 10)
  end

  it "mostra o evento e abre o detalhe com IP e navegador, pondo audit_open na URL" do
    find("button", text: "fez login").click

    within("aside[aria-label='Detalhe do registro']") do
      expect(page).to have_text("203.0.113.9", wait: 10)
      expect(page).to have_text("Mozilla/5.0 Teste")
    end
    expect(page).to have_current_path(/audit_open=event-\d+/)
  end

  it "mudança de registro mostra o diff, o motivo e quem fez" do
    find("button", text: "alterou o papel").click

    within("aside[aria-label='Detalhe do registro']") do
      expect(page).to have_css("[data-diff-field='name'] [data-diff-side='before']", text: "suporte", wait: 10)
      expect(page).to have_css("[data-diff-field='name'] [data-diff-side='after']", text: "suporte n2")
      expect(page).to have_text("Renomeado")
      expect(page).to have_text(viewer.email_address)
    end
  end

  it "recarregar a página mantém o registro aberto" do
    find("button", text: "fez login").click
    expect(page).to have_current_path(/audit_open=event-/, wait: 10)

    visit current_url

    within("aside[aria-label='Detalhe do registro']") do
      expect(page).to have_text("203.0.113.9", wait: 10)
    end
  end
end
