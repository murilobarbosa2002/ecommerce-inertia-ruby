require "rails_helper"

# Cursor personalizado (DESIGN.md, seção 10) num Chromium real: o desenho
# segue o mouse, acende sobre o clicável, some sobre o campo de texto (onde o
# cursor nativo volta) e fica desligado em forced-colors. Posição, cursor
# computado e transições só existem num navegador de verdade (docs/adr/0046).
RSpec.describe "Cursor personalizado do painel", type: :system, fine_pointer: true do
  before do
    sign_in_as_admin(permissions: %w[manage_admins])
    visit admin_admins_path
    expect(page).to have_css("main#main-content h1", wait: 10)
  end

  def mouse
    page.driver.browser.mouse
  end

  def current_center_of(selector)
    rect = page.evaluate_script("(() => { const r = document.querySelector(#{selector.to_json}).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()")
    [ rect["x"].round, rect["y"].round ]
  end

  # A página entra com uma animação escalonada: o elemento ainda se move logo
  # depois de carregar, e o mouse parado numa posição velha cai em outro
  # elemento. Espera o centro ficar igual em duas leituras seguidas.
  def center_of(selector)
    previous = nil
    wait_until(timeout: 5) do
      current = current_center_of(selector)
      stable = current == previous
      previous = current
      sleep 0.15
      stable
    end
    current_center_of(selector)
  end

  def move_mouse_to(x, y)
    mouse.move(x: x, y: y)
  end

  def computed_cursor(selector)
    page.evaluate_script("getComputedStyle(document.querySelector(#{selector.to_json})).cursor")
  end

  def ring_size
    page.evaluate_script("Math.round(document.querySelector('[data-cursor-ring]').getBoundingClientRect().width)")
  end

  def wait_until(timeout: 5)
    deadline = Process.clock_gettime(Process::CLOCK_MONOTONIC) + timeout
    loop do
      return true if yield
      return false if Process.clock_gettime(Process::CLOCK_MONOTONIC) > deadline

      sleep 0.05
    end
  end

  it "mantém o cursor nativo até o primeiro movimento e depois o esconde" do
    expect(page).to have_css("[data-cursor-host]", visible: :all)
    expect(page.evaluate_script("document.documentElement.hasAttribute('data-custom-cursor')")).to be(false)
    expect(computed_cursor("main")).not_to eq("none")

    move_mouse_to(400, 300)

    expect(page).to have_css("html[data-custom-cursor]", wait: 5)
    expect(page).to have_css("[data-cursor-host][data-active]", visible: :all)
    expect(computed_cursor("main")).to eq("none")
  end

  it "o anel acompanha o ponteiro com inércia e termina embaixo dele" do
    move_mouse_to(200, 200)
    expect(page).to have_css("[data-cursor-host][data-active]", visible: :all, wait: 5)

    move_mouse_to(500, 350)

    # O anel anda uma fração do caminho por quadro (uns 30 quadros até chegar) e
    # numa máquina sem GPU (o CI) a cena WebGL deixa a página em poucos quadros
    # por segundo: o prazo é em segundos, não em quadros.
    arrived = wait_until(timeout: 30) do
      center = page.evaluate_script("(() => { const r = document.querySelector('[data-cursor-ring]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()")
      (center[0] - 500).abs < 1 && (center[1] - 350).abs < 1
    end
    expect(arrived).to be(true)
  end

  it "o anel cresce para 48px sobre um clicável e volta a 32px fora dele" do
    move_mouse_to(*center_of("main#main-content a[href='#{new_admin_admin_path}']"))

    expect(page).to have_css("[data-cursor-host][data-target='hot']", visible: :all, wait: 5)
    expect(wait_until { ring_size == 48 }).to be(true)

    move_mouse_to(5, 5)
    expect(page).to have_css("[data-cursor-host][data-target='default']", visible: :all, wait: 5)
    expect(wait_until { ring_size == 32 }).to be(true)
  end

  it "sobre o campo de busca o desenho some e o cursor nativo de texto volta" do
    move_mouse_to(*center_of("input[type='search'], input[type='text']"))

    expect(page).to have_css("[data-cursor-host][data-target='text']", visible: :all, wait: 5)
    expect(computed_cursor("input[type='search'], input[type='text']")).to eq("text")
    expect(page.evaluate_script("getComputedStyle(document.querySelector('[data-cursor-dot]')).opacity")).to eq("0")
  end

  it "encolhe o anel enquanto o botão do mouse está pressionado" do
    move_mouse_to(450, 320)
    expect(page).to have_css("[data-cursor-host][data-active]", visible: :all, wait: 5)

    mouse.down
    expect(page).to have_css("[data-cursor-host][data-down]", visible: :all, wait: 5)
    expect(wait_until { ring_size == 22 }).to be(true)

    mouse.up
    expect(page).to have_no_css("[data-cursor-host][data-down]", visible: :all, wait: 5)
  end

  it "fica desligado em forced-colors: sem desenho e sem esconder o cursor nativo" do
    page.driver.browser.page.command("Emulation.setEmulatedMedia", features: [ { name: "forced-colors", value: "active" } ])

    expect(page).to have_no_css("[data-cursor-host]", visible: :all, wait: 5)
    move_mouse_to(400, 300)
    sleep 0.2
    expect(page.evaluate_script("document.documentElement.hasAttribute('data-custom-cursor')")).to be(false)
  end
end
