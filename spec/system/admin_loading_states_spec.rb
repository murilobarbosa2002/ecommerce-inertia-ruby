require "rails_helper"

# Estados de carregamento num Chromium real (docs/adr/0046, DESIGN.md seção 9):
# a tela inicial some quando o app monta, e a barra de progresso própria
# substitui a padrão do Inertia.
RSpec.describe "Estados de carregamento do painel", type: :system do
  before { sign_in_as_admin(permissions: %w[manage_admins manage_roles]) }

  it "remove a tela de carregamento inicial depois que o app monta" do
    visit admin_admins_path

    expect(page).to have_css("h1", text: "Admins", wait: 10)
    expect(page).to have_no_css("#boot-screen")
  end

  it "usa a barra de progresso própria, escondida ao fim da navegação" do
    visit admin_admins_path
    expect(page).to have_css("[data-progress]", visible: :all, wait: 10)

    click_link "Papéis"

    expect(page).to have_current_path(admin_roles_path)
    expect(page).to have_css("[data-progress='hidden']", visible: :all, wait: 5)
    expect(page).to have_no_css("#nprogress", visible: :all)
  end
end
