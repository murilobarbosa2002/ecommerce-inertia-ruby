require "rails_helper"

# Paleta de comandos (docs/adr/0056) num Chromium real: abre por Ctrl K e pelo
# botão de busca, filtra, navega por teclado e só lista o que a permissão da
# conta abre. Foco, portal do diálogo e navegação do Inertia só existem num
# navegador de verdade.
RSpec.describe "Paleta de comandos do painel", type: :system do
  let(:permissions) { %w[manage_admins manage_roles] }

  before do
    sign_in_as_admin(permissions: permissions)
    visit root_path
    expect(page).to have_css("main#main-content h1", wait: 10)
  end

  def keyboard
    page.driver.browser.keyboard
  end

  def press_ctrl_k
    keyboard.type([ :control, "k" ])
  end

  def palette
    find("[role=dialog]", wait: 5)
  end

  def option_names
    within(palette) { all("[role=option]").map(&:text) }
  end

  # O Radix devolve o foco depois que o diálogo sai do DOM (depois da animação
  # de saída), então a checagem do foco espera em vez de ler na hora.
  def wait_until(timeout: 5)
    deadline = Process.clock_gettime(Process::CLOCK_MONOTONIC) + timeout
    loop do
      return true if yield
      return false if Process.clock_gettime(Process::CLOCK_MONOTONIC) > deadline

      sleep 0.05
    end
  end

  def open_palette
    press_ctrl_k
    expect(page).to have_css("[role=dialog] [role=combobox]", wait: 5)
  end

  it "abre por Ctrl K com o foco no campo de busca e fecha com Esc devolvendo o foco" do
    find("button[data-sidebar-search]").click
    expect(page).to have_css("[role=dialog] [role=combobox]", wait: 5)
    keyboard.type(:escape)
    expect(page).to have_no_css("[role=dialog]", wait: 5)

    press_ctrl_k
    expect(page).to have_css("[role=dialog] [role=combobox]", wait: 5)
    expect(page.evaluate_script("document.activeElement.getAttribute('role')")).to eq("combobox")
  end

  it "o botão de busca da barra lateral abre a paleta e o Esc devolve o foco a ele" do
    find("button[data-sidebar-search]").click
    expect(page).to have_css("[role=dialog] [role=combobox]", wait: 5)

    keyboard.type(:escape)

    expect(page).to have_no_css("[role=dialog]", wait: 5)
    expect(wait_until { page.evaluate_script("document.activeElement.hasAttribute('data-sidebar-search')") }).to be(true)
  end

  it "lista só o que a permissão da conta abre" do
    open_palette

    expect(option_names).to eq([ "Painel", "Admins", "Papéis", "Meu perfil", "Novo admin", "Novo papel", "Alternar tema" ])
    expect(option_names).not_to include("Auditoria", "Configurações da loja")
  end

  context "sem nenhuma permissão" do
    let(:permissions) { [] }

    it "mostra só o que não exige permissão" do
      open_palette

      expect(option_names).to eq([ "Painel", "Meu perfil", "Alternar tema" ])
    end
  end

  it "filtra pelo que se digita, sem diferenciar acento" do
    open_palette
    keyboard.type("papeis")

    expect(page).to have_css("[role=option]", count: 1, wait: 5)
    expect(option_names).to eq([ "Papéis" ])
  end

  it "navega por setas e Enter até a página escolhida" do
    open_palette
    keyboard.type(:down)
    keyboard.type(:enter)

    expect(page).to have_current_path(admin_admins_path, wait: 10)
    expect(page).to have_no_css("[role=dialog]", wait: 5)
  end

  it "clicar num item vai para a página" do
    open_palette
    find("[role=option]", text: "Novo papel").click

    expect(page).to have_current_path(new_admin_role_path, wait: 10)
  end

  it "o item Alternar tema troca o tema" do
    was_dark = page.evaluate_script("document.documentElement.classList.contains('dark')")
    open_palette
    find("[role=option]", text: "Alternar tema").click

    changed = page.evaluate_script("document.documentElement.classList.contains('dark')") != was_dark
    deadline = Process.clock_gettime(Process::CLOCK_MONOTONIC) + 10
    until changed || Process.clock_gettime(Process::CLOCK_MONOTONIC) > deadline
      sleep 0.1
      changed = page.evaluate_script("document.documentElement.classList.contains('dark')") != was_dark
    end

    expect(changed).to be(true)
  end

  it "abre mesmo com o foco dentro de um campo de texto" do
    visit admin_admins_path
    expect(page).to have_css("input[type='search'], input[type='text']", wait: 10)
    find("input[type='search'], input[type='text']").click

    press_ctrl_k

    expect(page).to have_css("[role=dialog] [role=combobox]", wait: 5)
  end
end
