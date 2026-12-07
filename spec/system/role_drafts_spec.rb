require "rails_helper"

# Rascunhos de papel num Chromium real (docs/adr/0062): o editor grava sozinho
# depois de uma pausa, a aba "Rascunhos" lista e continua, e salvar de vez ou
# descartar remove o rascunho. O jsdom não reproduz o partial reload do Inertia
# nem o layout.
RSpec.describe "Rascunhos de papel", type: :system do
  let!(:viewer) { sign_in_as_admin(permissions: %w[manage_roles]) }
  let!(:suporte) { create(:role, name: "suporte") }

  def wait_for_draft(count)
    Timeout.timeout(10) { sleep 0.2 until RoleDraft.count == count }
  end

  # O `visit` relativo perde a query neste setup: abre-se pela tela e recarrega-se
  # a URL completa.
  def open_new_editor
    visit admin_roles_path
    click_button "Novo papel"
    expect(page).to have_field("Nome", with: "", wait: 10)
  end

  def open_role(name)
    find("button", text: name).click
    expect(page).to have_field("Nome", with: name, wait: 10)
  end

  it "papel novo: grava o rascunho sozinho e a página recarregada o mostra" do
    open_new_editor
    fill_in "Nome", with: "gerente"
    find("label", text: "manage_roles").click

    wait_for_draft(1)
    draft = RoleDraft.last
    expect(draft).to have_attributes(name: "gerente", author_id: viewer.id, role_id: nil)
    expect(draft.permission_ids).to eq([ Permission.find_by!(key: "manage_roles").id ])
    expect(page).to have_text("Rascunho salvo", wait: 10)

    visit current_url
    expect(page).to have_field("Nome", with: "gerente", wait: 10)
    expect(page).to have_text("Rascunho não salvo")
  end

  it "a aba Rascunhos lista o rascunho e Continuar reabre o editor com ele" do
    create(:role_draft, author: viewer, name: "marketing")

    visit admin_roles_path
    click_on "Rascunhos"
    expect(page).to have_text("marketing", wait: 10)

    click_on "Continuar"
    expect(page).to have_field("Nome", with: "marketing", wait: 10)
  end

  it "publicar (criar o papel) remove o rascunho" do
    open_new_editor
    fill_in "Nome", with: "gerente"
    fill_in "Motivo da criação", with: "Time novo"
    wait_for_draft(1)

    click_button_when_stable "Criar papel"

    expect(page).to have_text("Papel criado com sucesso", wait: 10)
    expect(RoleDraft.count).to eq(0)
    expect(Role.exists?(name: "gerente")).to be(true)
  end

  it "edição: alterar grava o rascunho; Descartar volta ao salvo e apaga o rascunho" do
    visit admin_roles_path
    open_role("suporte")
    fill_in "Nome", with: "suporte-2"
    wait_for_draft(1)
    expect(RoleDraft.last).to have_attributes(role_id: suporte.id, name: "suporte-2")

    visit current_url
    expect(page).to have_field("Nome", with: "suporte-2", wait: 10)
    expect(page).to have_text("Rascunho não salvo")

    click_button_when_stable "Descartar rascunho"

    expect(page).to have_field("Nome", with: "suporte", wait: 10)
    wait_for_draft(0)
    expect(suporte.reload.name).to eq("suporte")
  end

  it "o papel com rascunho ganha o selo na lista" do
    create(:role_draft, role: suporte, name: "suporte-2")

    visit admin_roles_path

    within(find("li", text: "suporte")) { expect(page).to have_text("Rascunho") }
  end
end
