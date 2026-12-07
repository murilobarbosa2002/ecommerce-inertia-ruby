require "rails_helper"

# Rascunhos de admin num Chromium real (docs/adr/0060): o formulário grava
# sozinho depois de uma pausa, a senha nunca vai junto, a lista tem a aba
# "Rascunhos", e salvar de vez ou descartar remove o rascunho.
RSpec.describe "Rascunhos de admin", type: :system do
  let!(:suporte) { create(:role, name: "suporte") }
  let!(:viewer) { sign_in_as_admin(permissions: %w[manage_admins]) }

  def wait_for_draft(count)
    Timeout.timeout(10) { sleep 0.2 until AdminDraft.count == count }
  end

  it "novo admin: grava o rascunho sozinho, sem a senha, e a página recarregada o mostra" do
    visit new_admin_admin_path
    fill_in "Nome", with: "Helena"
    fill_in "E-mail", with: "helena@example.com"
    fill_in "Senha", with: AdminCredentials::VALID_PASSWORD

    wait_for_draft(1)
    draft = AdminDraft.last
    expect(draft).to have_attributes(first_name: "Helena", email_address: "helena@example.com", author_id: viewer.id)
    expect(draft.attributes.values.compact.map(&:to_s).join).not_to include(AdminCredentials::VALID_PASSWORD)
    expect(page).to have_text("Rascunho salvo", wait: 10)

    visit new_admin_admin_path
    expect(page).to have_field("Nome", with: "Helena", wait: 10)
    expect(page).to have_field("Senha", with: "")
    expect(page).to have_css("h1", text: "Novo admin")
    expect(page).to have_css("[data-slot=badge], span", text: "Rascunho")
  end

  it "a aba Rascunhos lista o rascunho e Continuar reabre o formulário com ele" do
    create(:admin_draft, author: viewer, first_name: "Marta", email_address: "marta@example.com")

    visit admin_admins_path
    click_on "Rascunhos"
    expect(page).to have_text("Marta", wait: 10)

    find("tr", text: "Marta").click
    click_on "Continuar"
    expect(page).to have_field("Nome", with: "Marta", wait: 10)
  end

  it "publicar (criar o admin) remove o rascunho" do
    visit new_admin_admin_path
    fill_in "Nome", with: "Helena"
    fill_in "Sobrenome", with: "Prado"
    fill_in "E-mail", with: "helena@example.com"
    find("#role_id").click
    find("[role=option]", text: "suporte").click
    fill_in "Senha", with: AdminCredentials::VALID_PASSWORD
    fill_in "Confirme a senha", with: AdminCredentials::VALID_PASSWORD
    fill_in "Motivo da criação", with: "Nova pessoa"
    wait_for_draft(1)

    click_button "Criar admin"

    expect(page).to have_current_path(admin_admins_path, wait: 10)
    expect(AdminDraft.count).to eq(0)
    expect(Admin.exists?(email_address: "helena@example.com")).to be(true)
  end

  describe "edição de um admin existente" do
    let!(:alvo) { create(:admin, first_name: "Carla", last_name: "Alvo", role: suporte) }

    it "alterar grava o rascunho; descartar volta aos dados salvos e apaga o rascunho" do
      visit edit_admin_admin_path(alvo)
      fill_in "Nome", with: "Carla Editada"
      wait_for_draft(1)
      expect(AdminDraft.last).to have_attributes(admin_id: alvo.id, first_name: "Carla Editada")

      visit edit_admin_admin_path(alvo)
      expect(page).to have_field("Nome", with: "Carla Editada", wait: 10)
      expect(page).to have_text("Rascunho não salvo")

      click_button_when_stable "Descartar rascunho"

      expect(page).to have_field("Nome", with: "Carla", wait: 10)
      wait_for_draft(0)
      expect(alvo.reload.first_name).to eq("Carla")
    end
  end
end
