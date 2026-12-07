require "rails_helper"

# Os helpers de spec/support/browser_helpers.rb são a base de toda
# verificação no navegador real (skill browser-verification) — se um deles
# quebrar em silêncio (ex. o tema não aplicar), as capturas mostram a coisa
# errada e ninguém percebe. Estes exemplos provam o efeito de cada um.
RSpec.describe "Helpers de verificação no navegador", type: :system do
  let(:dir) { Rails.root.join("tmp", "browser-helpers-spec").to_s }

  after { FileUtils.rm_rf(dir) }

  # O limite de CPU fica no navegador, que os exemplos seguintes reaproveitam:
  # sem voltar ao normal, o exemplo lento deixaria os outros lentos também.
  after { page.driver.browser.page.command("Emulation.setCPUThrottlingRate", rate: 1) }

  it "sign_in_as_admin entra no painel com 2FA e aplica as permissões pedidas" do
    admin = sign_in_as_admin(permissions: %w[manage_admins])

    expect(admin.otp_required_for_login).to be(true)
    expect(page).to have_link("Admins")
    expect(page).to have_no_link("Papéis")
  end

  it "sign_in_as_admin entra mesmo numa máquina lenta (CPU 16 vezes mais lenta, como o CI sem GPU)" do
    skip "só roda local: o CI sem GPU já é a máquina lenta que este exemplo imita" if ENV["CI"]
    page.driver.browser.page.command("Emulation.setCPUThrottlingRate", rate: 16)

    sign_in_as_admin

    expect(page).to have_current_path(root_path)
  end

  it "submit_login_form envia o login mesmo numa máquina lenta e a próxima tela aparece dentro do prazo largo" do
    skip "só roda local: o CI sem GPU já é a máquina lenta que este exemplo imita" if ENV["CI"]
    page.driver.browser.page.command("Emulation.setCPUThrottlingRate", rate: 32)
    admin = create(:admin)

    submit_login_form(admin)

    expect(page).to have_current_path(root_path, wait: BrowserHelpers::SIGN_IN_WAIT)
  end

  it "use_theme troca o tema da página sem recarregar" do
    sign_in_as_admin

    use_theme("dark")
    expect(page.evaluate_script("document.documentElement.classList.contains('dark')")).to be(true)

    use_theme("light")
    expect(page.evaluate_script("document.documentElement.classList.contains('dark')")).to be(false)
  end

  it "capture_screens salva uma imagem por largura e tema" do
    sign_in_as_admin

    paths = capture_screens("painel", dir: dir, widths: [ 375, 1440 ], settle: 0.1)

    expect(paths.map { |path| File.basename(path) }).to contain_exactly(
      "painel-375-light.png", "painel-375-dark.png", "painel-1440-light.png", "painel-1440-dark.png"
    )
    expect(paths).to all(satisfy { |path| File.size(path).positive? })
  end

  it "emulate_media simula prefers-reduced-motion" do
    sign_in_as_admin

    emulate_media(reduced_motion: true)

    expect(page.evaluate_script("matchMedia('(prefers-reduced-motion: reduce)').matches")).to be(true)
  end

  describe "WebGL do navegador" do
    def webgl2_available?
      page.evaluate_script("!!document.createElement('canvas').getContext('webgl2')")
    end

    it "fica desligado por padrão, para o login não depender de shader em software" do
      visit new_admin_session_path

      expect(webgl2_available?).to be(false)
    end

    it "liga com webgl: true", webgl: true do
      visit new_admin_session_path

      expect(webgl2_available?).to be(true)
    end
  end
end
