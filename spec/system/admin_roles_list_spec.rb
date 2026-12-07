require "rails_helper"

# Lista de papéis em mestre-detalhe num Chromium real: o papel aberto vive na
# URL (?roles_open=ID), o detalhe é um painel ao lado no desktop e um Drawer no
# celular, o papel comum é editado ali mesmo e o owner aparece imutável. O jsdom não reproduz a navegação do
# Inertia nem o layout.
RSpec.describe "Lista de papéis", type: :system do
  let!(:viewer) { sign_in_as_admin(permissions: %w[manage_roles manage_admins]) }
  let!(:suporte) { create(:role, name: "suporte") }
  let!(:owner) do
    create(:role, name: "owner").tap { |role| Permission.find_each { |permission| role.permissions << permission } }
  end

  before do
    suporte.permissions << Permission.find_by!(key: "manage_admins")
    create(:admin, first_name: "Bia", last_name: "Souza", email_address: "bia@example.com", role: suporte)
    visit admin_roles_path
    expect(page).to have_css("h1", text: "Papéis", wait: 10)
  end

  it "mostra a contagem de permissões e de admins de cada papel" do
    within(find("li", text: "suporte")) do
      expect(page).to have_text("1 permissão")
      expect(page).to have_text("1")
    end
  end

  it "escolher um papel abre o detalhe ao lado e põe roles_open na URL" do
    find("button", text: "suporte").click

    within("aside[aria-label='Detalhe do papel']") do
      expect(page).to have_text("manage_admins", wait: 10)
      expect(page).to have_text("Bia Souza")
      expect(page).to have_field("Nome", with: "suporte")
    end
    expect(page).to have_current_path(/roles_open=#{suporte.id}/)
  end

  it "recarregar a página mantém o papel aberto, e o owner fica imutável, sem campos nem Excluir" do
    find("button", text: "owner").click
    expect(page).to have_current_path(/roles_open=#{owner.id}/, wait: 10)

    visit current_url

    within("aside[aria-label='Detalhe do papel']") do
      expect(page).to have_text("Imutável", wait: 10)
      expect(page).to have_no_field("Nome")
      expect(page).to have_no_button("Excluir papel")
      expect(page).to have_css("li[data-granted=true]", minimum: 1)
      expect(page).to have_no_css("li[data-granted=false]")
    end
  end

  it "no celular o detalhe abre num Drawer, sem rolagem horizontal" do
    resize_viewport(320, 900)
    visit admin_roles_path
    expect(page).to have_css("h1", text: "Papéis", wait: 10)

    find("button", text: "suporte").click

    expect(page).to have_css("[role=dialog]", text: "manage_admins", wait: 10)
    expect(page).to have_no_css("aside[aria-label='Detalhe do papel']")
    expect(page.evaluate_script("document.documentElement.scrollWidth - document.documentElement.clientWidth")).to be <= 0
  end

  describe "editor inline" do
    let(:extra_permission) { Permission.find_by!(key: "manage_roles") }

    def open_role(name)
      find("button", text: name).click
      expect(page).to have_field("Nome", with: name, wait: 10)
    end

    it "edita nome e permissões, grava o motivo na auditoria e volta a barra para limpa" do
      open_role("suporte")

      fill_in "Nome", with: "suporte-n2"
      find("label", text: "manage_roles").click
      fill_in "Motivo da alteração", with: "Reorganização do time"
      expect(page).to have_text("Alterações não salvas")
      click_button_when_stable "Salvar alterações"

      expect(page).to have_text("Papel atualizado com sucesso", wait: 10)
      expect(page).to have_text("Nenhuma alteração pendente", wait: 10)
      expect(suporte.reload.name).to eq("suporte-n2")
      expect(suporte.permissions).to include(extra_permission)
      expect(suporte.versions.last.change_reason).to eq("Reorganização do time")
    end

    it "Novo papel abre o editor vazio e cria o papel, que fica aberto" do
      click_button "Novo papel"
      expect(page).to have_current_path(/roles_open=new/, wait: 10)

      fill_in "Nome", with: "gerente"
      find("label", text: "manage_roles").click
      fill_in "Motivo da criação", with: "Time de gerência"
      click_button_when_stable "Criar papel"

      expect(page).to have_field("Nome", with: "gerente", wait: 10)
      expect(Role.find_by(name: "gerente").permissions).to contain_exactly(extra_permission)
    end

    it "não deixa excluir um papel que ainda tem admins" do
      open_role("suporte")

      expect(page).to have_button("Excluir papel", disabled: true)
      expect(page).to have_text("1 admin ainda tem este papel")
    end

    it "exclui um papel sem admins pedindo o motivo" do
      create(:role, name: "temporario")
      visit admin_roles_path
      open_role("temporario")

      click_button_when_stable "Excluir papel"
      within("[role=dialog]") do
        fill_in "Motivo da exclusão", with: "Não é mais usado"
        click_button_when_stable "Excluir papel"
      end

      expect(page).to have_text("Papel excluído com sucesso", wait: 10)
      expect(Role.find_by(name: "temporario")).to be_nil
    end

    it "pergunta antes de trocar de papel com alterações não salvas, e fica se a pessoa recusar" do
      open_role("suporte")
      fill_in "Nome", with: "suporte-x"

      dismiss_confirm { find("button", text: "owner").click }

      expect(page).to have_field("Nome", with: "suporte-x")
      expect(page).to have_no_css("li[data-granted]")
    end

    it "troca de papel depois de confirmar que descarta as alterações" do
      open_role("suporte")
      fill_in "Nome", with: "suporte-x"

      accept_confirm { find("button", text: "owner").click }

      expect(page).to have_text("Imutável", wait: 10)
      expect(suporte.reload.name).to eq("suporte")
    end
  end
end
