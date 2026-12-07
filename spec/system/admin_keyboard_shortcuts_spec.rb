require "rails_helper"

# Motor dos atalhos de teclado (docs/adr/0055) num Chromium real: a sequência
# G/N mais a tecla da página navega, a dica aparece durante a espera e nada
# dispara dentro de um campo de texto. Foco, eventos de teclado e navegação do
# Inertia só existem num navegador de verdade.
RSpec.describe "Atalhos de teclado do painel", type: :system do
  let!(:admin) { sign_in_as_admin(permissions: %w[manage_admins manage_roles]) }

  def keyboard
    page.driver.browser.keyboard
  end

  def type_keys(*keys)
    keys.each { |key| keyboard.type(key) }
  end

  # A dica some sozinha em 1,6s. Num Chromium lento (o CI, sem GPU) a asserção
  # pode chegar depois disso; em vez de correr contra o relógio, um observador
  # na página registra cada estado da dica e o spec lê o registro.
  def record_hint_states
    page.execute_script(<<~JS)
      window.__hintStates = [];
      const hint = document.querySelector("[data-shortcut-hint]");
      const record = () => window.__hintStates.push({ state: hint.dataset.shortcutHint, text: hint.textContent });
      new MutationObserver(record).observe(hint, { attributes: true, childList: true, subtree: true, characterData: true });
    JS
  end

  def hint_states
    page.evaluate_script("window.__hintStates")
  end

  def wait_for_hint_state(state, timeout: 10)
    deadline = Process.clock_gettime(Process::CLOCK_MONOTONIC) + timeout
    loop do
      return true if hint_states.any? { |entry| entry["state"] == state }
      return false if Process.clock_gettime(Process::CLOCK_MONOTONIC) > deadline

      sleep 0.05
    end
  end

  before do
    visit root_path
    expect(page).to have_css("main#main-content h1", wait: 10)
  end

  it "N A abre o formulário de novo admin" do
    type_keys("n", "a")

    expect(page).to have_current_path(new_admin_admin_path, wait: 10)
  end

  it "N P abre o editor de novo papel" do
    type_keys("n", "p")

    expect(page).to have_current_path(admin_roles_path(roles_open: "new"), wait: 10)
    expect(page).to have_css("[data-role-editor=new]", wait: 10)
  end

  it "mostra a dica com as páginas do prefixo enquanto espera a segunda tecla" do
    record_hint_states
    type_keys("n")

    expect(wait_for_hint_state("visible")).to be(true)
    visible = hint_states.find { |entry| entry["state"] == "visible" && entry["text"].include?("Novo") }
    expect(visible["text"]).to include("Novo admin").and include("Novo papel")
  end

  it "a dica some sozinha depois de 1,6s e a segunda tecla deixa de valer" do
    record_hint_states
    type_keys("n")
    expect(wait_for_hint_state("visible")).to be(true)

    expect(page).to have_css("[data-shortcut-hint='hidden']", visible: :all, wait: 10)
    type_keys("a")
    sleep 0.5

    expect(page).to have_current_path(root_path)
  end

  it "nunca dispara dentro de um campo de texto" do
    visit admin_admins_path
    expect(page).to have_css("input[type='search'], input[type='text']", wait: 10)
    find("input[type='search'], input[type='text']").click

    type_keys("n", "a")
    sleep 0.5

    expect(page).to have_current_path(admin_admins_path, ignore_query: true)
    expect(find("input[type='search'], input[type='text']").value).to eq("na")
  end

  it "não navega com um diálogo aberto" do
    find("button[aria-label='Configurar atalhos']").click
    expect(page).to have_css("[role=dialog]", wait: 5)

    type_keys("n", "a")
    sleep 0.5

    expect(page).to have_current_path(root_path)
  end

  it "usa a tecla personalizada da conta no lugar da padrão" do
    admin.update!(quick_action_keys: [ "new_admin" ], shortcut_bindings: { "new_admin" => "n x" })
    visit root_path
    expect(page).to have_css("main#main-content h1", wait: 10)

    type_keys("n", "a")
    sleep 0.5
    expect(page).to have_current_path(root_path)

    type_keys("n", "x")
    expect(page).to have_current_path(new_admin_admin_path, wait: 10)
  end

  it "navega para uma página de navegação fixada, com a permissão dela" do
    admin.update!(quick_action_keys: [ "roles", "audit_events" ], shortcut_bindings: { "roles" => "g r", "audit_events" => "g u" })
    visit root_path
    expect(page).to have_css("main#main-content h1", wait: 10)

    type_keys("g", "u")
    sleep 0.5
    expect(page).to have_current_path(root_path)

    type_keys("g", "r")
    expect(page).to have_current_path(admin_roles_path, wait: 10)
  end

  it "não faz nada com os atalhos desativados na conta" do
    admin.update!(keyboard_shortcuts_enabled: false)
    visit root_path
    expect(page).to have_css("main#main-content h1", wait: 10)

    type_keys("n", "a")
    sleep 0.5

    expect(page).to have_current_path(root_path)
    expect(page).to have_no_css("[data-shortcut-hint='visible']", visible: :all)
  end

  it "mostra a tecla da conta no botão Novo admin do cabeçalho e some com os atalhos desligados" do
    within("main#main-content header") do
      expect(page).to have_css("a", text: "Novo admin")
      expect(page).to have_css("[data-shortcut-badge]", text: "N A")
    end

    admin.update!(keyboard_shortcuts_enabled: false)
    visit root_path
    expect(page).to have_css("main#main-content h1", wait: 10)

    expect(page).to have_no_css("main#main-content header [data-shortcut-badge]")
  end
end
