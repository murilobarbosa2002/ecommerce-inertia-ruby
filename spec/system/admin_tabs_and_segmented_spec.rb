require "rails_helper"

# Abas com traço deslizante e controle segmentado num Chromium real
# (docs/adr/0046, DESIGN.md seções 7 e 9). Medidas de layout e navegação por
# setas não existem no jsdom (offsetLeft/offsetWidth são sempre 0), então só
# um navegador de verdade prova que o indicador acompanha o item ativo.
RSpec.describe "Abas e controle segmentado", type: :system do
  before do
    sign_in_as_admin
    visit admin_design_system_path
    expect(page).to have_css("#gallery-tabs", wait: 10)
  end

  # O Radix só marca a opção se a seta ainda estiver pressionada quando o foco
  # chega (a mudança de foco é assíncrona); press_key solta a tecla na hora.
  # Numa máquina sem GPU (o CI) a cena WebGL deixa a thread principal lenta e o
  # foco chega depois de 100ms: segura a tecla até a condição valer, com prazo.
  def hold_key(key, timeout: 5)
    keyboard = page.driver.browser.keyboard
    keyboard.down(key)
    deadline = Process.clock_gettime(Process::CLOCK_MONOTONIC) + timeout
    sleep 0.1 unless block_given?
    loop do
      break if !block_given? || yield
      break if Process.clock_gettime(Process::CLOCK_MONOTONIC) > deadline

      sleep 0.05
    end
    keyboard.up(key)
  end

  def box(selector)
    page.evaluate_script(<<~JS)
      (() => {
        const rect = document.querySelector(#{selector.to_json}).getBoundingClientRect();
        return { left: Math.round(rect.left), width: Math.round(rect.width), height: Math.round(rect.height) };
      })()
    JS
  end

  # O traço desliza por uma transição de 450ms; numa máquina sem GPU e com a
  # galeria cheia de efeitos, a transição leva mais que um sleep fixo. Espera o
  # traço chegar em vez de medir no meio do caminho.
  def wait_until_aligned(moving, target)
    deadline = Process.clock_gettime(Process::CLOCK_MONOTONIC) + 5
    loop do
      break if box(moving)["left"] == box(target)["left"] && box(moving)["width"] == box(target)["width"]
      break if Process.clock_gettime(Process::CLOCK_MONOTONIC) > deadline

      sleep 0.1
    end
  end

  it "o traço da aba tem 2px e fica sobre a aba ativa, também depois de trocar" do
    find("#gallery-tabs [role=tab]", text: "Segurança").click

    expect(page).to have_css("#gallery-tabs [role=tab][aria-selected=true]", text: "Segurança")
    wait_until_aligned("#gallery-tabs [data-tabs-indicator]", "#gallery-tabs [role=tab][data-state=active]")
    indicator = box("#gallery-tabs [data-tabs-indicator]")
    active = box("#gallery-tabs [role=tab][data-state=active]")

    expect(indicator["height"]).to eq(2)
    expect(indicator["left"]).to eq(active["left"])
    expect(indicator["width"]).to eq(active["width"])
  end

  it "as setas movem o foco e marcam a opção do controle segmentado" do
    find("#gallery-segmented-control [role=radio]", text: "7d").click
    hold_key(:right) do
      page.evaluate_script("document.querySelector('#gallery-segmented-control [role=radio][data-state=checked]')?.textContent.includes('30d')")
    end

    expect(page).to have_css("#gallery-segmented-control [role=radio][data-state=checked]", text: "30d")
    wait_until_aligned("#gallery-segmented-control [data-segmented-thumb]", "#gallery-segmented-control [role=radio][data-state=checked]")
    thumb = box("#gallery-segmented-control [data-segmented-thumb]")
    checked = box("#gallery-segmented-control [role=radio][data-state=checked]")

    expect(thumb["left"]).to eq(checked["left"])
    expect(thumb["width"]).to eq(checked["width"])
  end
end
