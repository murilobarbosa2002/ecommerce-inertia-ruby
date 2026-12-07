require "rails_helper"

# Novo admin e Editar admin num Chromium real: seções, barra de salvar com
# "alterações não salvas", descartar e as guardas da seção Segurança. O envio
# passa pelo Inertia e pelo backend de verdade, que o jsdom não cobre.
RSpec.describe "Formulários de admin", type: :system do
  let!(:suporte) { create(:role, name: "suporte") }
  let!(:viewer) do
    sign_in_as_admin(permissions: %w[manage_admins reset_two_factor delete_admin])
  end

  describe "Novo admin" do
    before do
      visit new_admin_admin_path
      expect(page).to have_css("h1", text: "Novo admin", wait: 10)
    end

    it "mostra as seções e começa com o botão de criar desabilitado" do
      expect(page).to have_css("section h2", text: "Identidade")
      expect(page).to have_css("section h2", text: "Acesso")
      expect(page).to have_css("section h2", text: "Motivo")
      expect(page).to have_button("Criar admin", disabled: true)
      expect(page).to have_text("Todos os campos, exceto celular, são obrigatórios")
    end

    it "a lista de papéis abre acima do layout (z-index maior que o do painel), não atrás dos cartões" do
      find("#role_id").click
      expect(page).to have_css("[role=option]", text: "suporte")

      # O Radix copia o z-index do conteúdo para o wrapper num efeito depois de
      # montar; sob carga a medição podia vir antes, com "auto" (NaN).
      Timeout.timeout(10) do
        sleep 0.1 until page.evaluate_script(
          "getComputedStyle(document.querySelector('[data-radix-popper-content-wrapper]')).zIndex"
        ) != "auto"
      end

      stacking = page.evaluate_script(<<~JS)
        (() => {
          const wrapper = document.querySelector("[data-radix-popper-content-wrapper]");
          const layout = document.querySelector("aside").closest("div.relative");
          return {
            popup: parseInt(getComputedStyle(wrapper).zIndex, 10),
            layout: parseInt(getComputedStyle(layout).zIndex, 10),
            width: Math.round(wrapper.getBoundingClientRect().width),
            trigger: Math.round(document.querySelector("#role_id").getBoundingClientRect().width)
          };
        })()
      JS

      expect(stacking["popup"]).to be > stacking["layout"]
      expect(stacking["width"]).to be >= stacking["trigger"]
    end

    it "cria o admin e volta para a lista com ele" do
      fill_in "Nome", with: "Helena"
      fill_in "Sobrenome", with: "Prado"
      fill_in "E-mail", with: "helena@example.com"
      find("#role_id").click
      find("[role=option]", text: "suporte").click
      fill_in "Senha", with: AdminCredentials::VALID_PASSWORD
      fill_in "Confirme a senha", with: AdminCredentials::VALID_PASSWORD
      fill_in "Motivo da criação", with: "Nova pessoa no time"

      expect(page).to have_text("Novo admin ainda não criado")
      click_button "Criar admin"

      expect(page).to have_current_path(admin_admins_path, wait: 10)
      expect(page).to have_text("helena@example.com", wait: 10)
      expect(Admin.find_by(email_address: "helena@example.com")&.role).to eq(suporte)
    end

    it "limpar apaga o que foi digitado" do
      fill_in "Nome", with: "Helena"
      click_button "Limpar"

      expect(page).to have_field("Nome", with: "")
      expect(page).to have_button("Criar admin", disabled: true)
    end
  end

  describe "Editar admin" do
    let!(:alvo) do
      create(:admin, :with_two_factor_enabled, first_name: "Carla", last_name: "Souza",
                                               email_address: "carla@example.com", role: suporte)
    end

    def open_edit(admin)
      visit edit_admin_admin_path(admin)
      expect(page).to have_css("h1", text: "Editar admin", wait: 10)
    end

    it "alterar mostra 'não salvas' e descartar volta ao que estava salvo" do
      open_edit(alvo)
      expect(page).to have_text("Nenhuma alteração pendente")

      fill_in "Nome", with: "Carolina"
      expect(page).to have_text("Alterações não salvas")

      click_button "Descartar"

      expect(page).to have_field("Nome", with: "Carla")
      expect(page).to have_text("Nenhuma alteração pendente")
    end

    it "salva a alteração com o motivo e registra no banco" do
      open_edit(alvo)
      fill_in "Nome", with: "Carolina"
      fill_in "Motivo da alteração", with: "Correção do nome"
      click_button "Salvar alterações"

      expect(page).to have_current_path(admin_admins_path, wait: 10)
      expect(alvo.reload.first_name).to eq("Carolina")
    end

    it "na própria conta, resetar 2FA e excluir ficam desabilitados com o motivo" do
      open_edit(viewer)

      expect(page).to have_text("esta é a sua conta")
      expect(page).to have_button("Resetar 2FA", disabled: true)
      expect(page).to have_text("Você não pode resetar o 2FA da própria conta.")
      expect(page).to have_button("Excluir", disabled: true)
      expect(page).to have_text("Você não pode excluir a própria conta.")
    end

    it "num admin sem 2FA ativo, resetar fica desabilitado" do
      pendente = create(:admin, email_address: "pendente@example.com", role: suporte)
      open_edit(pendente)

      expect(page).to have_button("Resetar 2FA", disabled: true)
      expect(page).to have_text("O 2FA desta conta já está pendente.")
      expect(page).to have_button("Excluir", disabled: false)
    end

    it "resetar o 2FA pede confirmação e desativa o 2FA do alvo" do
      open_edit(alvo)
      click_button "Resetar 2FA"
      within("[role=alertdialog]") { click_button_when_stable "Resetar 2FA" }

      expect(page).to have_text("Resetar 2FA", wait: 10)
      expect(page).to have_css("[data-security-action=reset-two-factor] button[disabled]", wait: 10)
      expect(alvo.reload.otp_required_for_login).to be(false)
    end
  end
end
