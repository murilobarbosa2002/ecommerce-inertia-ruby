require "rails_helper"

# O PanelLayout é um layout persistente do Inertia (Page.layout): navegar entre
# telas troca só o conteúdo, e o menu lateral, a barra superior e o estado
# deles continuam no DOM. Só um Chromium real prova isso — no jsdom o layout
# "persistia" mesmo quando cada página renderizava o próprio (docs/adr/0053).
RSpec.describe "Layout persistente do painel", type: :system do
  before do
    sign_in_as_admin(permissions: %w[manage_admins manage_roles view_audit_log])
    visit admin_admins_path
    expect(page).to have_css("main#main-content")
  end

  def mark_layout
    page.execute_script(<<~JS)
      document.querySelector("aside").dataset.persisted = "sim"
      document.querySelector("main#main-content").dataset.persisted = "sim"
      document.querySelector("header").dataset.persisted = "sim"
    JS
  end

  # O menu encolhe numa transição de 250ms; clicar num link enquanto ele ainda
  # se move erra o alvo numa máquina sem GPU. Espera a largura final.
  def wait_for_sidebar_width(width)
    deadline = Process.clock_gettime(Process::CLOCK_MONOTONIC) + 5
    until page.evaluate_script("Math.round(document.querySelector('aside').getBoundingClientRect().width)") == width
      break if Process.clock_gettime(Process::CLOCK_MONOTONIC) > deadline

      sleep 0.1
    end
  end

  def persisted?(selector)
    page.evaluate_script("document.querySelector(#{selector.to_json})?.dataset.persisted === 'sim'")
  end

  it "navegar pelo menu mantém o menu lateral, a barra superior e o conteúdo-raiz no DOM" do
    mark_layout

    within("aside nav") { click_link "Papéis" }
    expect(page).to have_css("h1", text: "Papéis")

    expect(persisted?("aside")).to be(true)
    expect(persisted?("header")).to be(true)
    expect(persisted?("main#main-content")).to be(true)
  end

  it "o menu recolhido continua recolhido ao navegar" do
    find("button[aria-label='Recolher menu']").click
    expect(page).to have_css("aside[class*='w-15']")
    wait_for_sidebar_width(60)

    within("aside nav") { click_link "Papéis", match: :first }
    expect(page).to have_css("h1", text: "Papéis")

    expect(page).to have_css("aside[class*='w-15']")
  end

  it "a pílula do item ativo é a mesma e passa a estar sobre o novo item" do
    page.execute_script("document.querySelector('[data-sidebar-pill]').dataset.persisted = 'sim'")

    within("aside nav") { click_link "Papéis" }
    expect(page).to have_css("h1", text: "Papéis")

    expect(persisted?("[data-sidebar-pill]")).to be(true)
    expect(page).to have_css("aside nav a[aria-current='page']", text: "Papéis")
  end

  it "o foco vai pro conteúdo ao trocar de tela" do
    within("aside nav") { click_link "Papéis" }
    expect(page).to have_css("h1", text: "Papéis")

    expect(page.evaluate_script("document.activeElement?.id")).to eq("main-content")
  end
end
