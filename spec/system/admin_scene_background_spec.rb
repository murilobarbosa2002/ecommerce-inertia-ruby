require "rails_helper"

# O fundo Prisma (WebGL2, docs/adr/0047) só se prova num Chromium real: o
# jsdom não tem WebGL2 e cai sempre no fallback em CSS. Aqui o shader precisa
# compilar de verdade, e a perda e a restauração do contexto (reinício da GPU,
# aba voltando do segundo plano) precisam levar ao fundo em CSS e de volta.
RSpec.describe "Fundo do painel (Prisma)", type: :system, webgl: true do
  before do
    sign_in_as_admin(permissions: %w[manage_admins])
    visit admin_admins_path
    expect(page).to have_css("main#main-content")
  end

  def scene_active?
    page.evaluate_script("document.querySelector('[data-scene-background]').hasAttribute('data-scene-webgl')")
  end

  def scene_canvas_display
    page.evaluate_script("getComputedStyle(document.querySelector('[data-scene-background] canvas')).display")
  end

  def blob_display
    page.evaluate_script("getComputedStyle(document.querySelector('[data-scene-background] .scene-blob-1')).display")
  end

  def lose_context
    page.execute_script(<<~JS)
      const canvas = document.querySelector("[data-scene-background] canvas");
      window.__loseContext = canvas.getContext("webgl2").getExtension("WEBGL_lose_context");
      window.__loseContext.loseContext();
    JS
  end

  def restore_context
    page.execute_script("window.__loseContext.restoreContext()")
  end

  it "o shader compila e a cena WebGL aparece no lugar do fallback em CSS" do
    expect(page).to have_css("[data-scene-background][data-scene-webgl]", visible: :all)

    expect(scene_canvas_display).to eq("block")
    expect(blob_display).to eq("none")
  end

  it "com o contexto perdido volta ao fundo em CSS, e ao ser restaurado retoma a cena" do
    expect(page).to have_css("[data-scene-background][data-scene-webgl]", visible: :all)

    lose_context
    expect(page).to have_no_css("[data-scene-background][data-scene-webgl]", visible: :all)
    expect(blob_display).to eq("block")
    expect(scene_canvas_display).to eq("none")

    restore_context
    expect(page).to have_css("[data-scene-background][data-scene-webgl]", visible: :all)
    expect(scene_canvas_display).to eq("block")
  end

  it "a troca de tema continua funcionando com a cena ativa" do
    expect(page).to have_css("[data-scene-background][data-scene-webgl]", visible: :all)

    find("header button[data-theme-toggle]").click
    expect(page).to have_css("html.dark", wait: 5)

    expect(scene_active?).to be(true)
  end
end
