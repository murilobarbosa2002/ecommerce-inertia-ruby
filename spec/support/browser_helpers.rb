# Helpers de system spec (Capybara + Cuprite, Chromium real) — os passos que
# toda verificação de UI no navegador repete: entrar no painel com 2FA,
# trocar de tema, fotografar em várias larguras, simular preferências do
# sistema e inspecionar o foco. Usados pelos system specs permanentes e pelos
# specs descartáveis de verificação (skill browser-verification).
module BrowserHelpers
  THEMES = %w[light dark].freeze
  WIDTHS = [ 320, 375, 768, 1024, 1440, 1920 ].freeze
  DEFAULT_SIZE = [ 1200, 800 ].freeze
  SIGN_IN_WAIT = 30

  # Cria um admin com 2FA ativo e um papel com as permissões pedidas, e
  # entra no painel pelo fluxo real de login + código. Devolve o admin.
  def sign_in_as_admin(permissions: [], **admin_attributes)
    role = create(:role)
    permissions.each do |key|
      role.permissions << (Permission.find_by(key: key) || create(:permission, key: key))
    end
    admin = create(:admin, :with_two_factor_enabled, role: role, **admin_attributes)

    # A tela de acesso roda a cena WebGL (docs/adr/0057); num Chromium sem GPU
    # (o CI) a página fica lenta e os 2s padrão do Capybara estouram a cada
    # passo, então cada espera do login tem prazo largo.
    submit_login_form(admin)
    fill_in "Código", with: ROTP::TOTP.new(admin.otp_secret).now, wait: SIGN_IN_WAIT
    click_button "Verificar", wait: SIGN_IN_WAIT
    expect(page).to have_current_path(root_path, wait: SIGN_IN_WAIT)

    admin
  end

  # Abre a tela de login e envia e-mail e senha, com o prazo largo de cada
  # passo (a cena WebGL deixa a página lenta no CI). Os specs que dirigem o
  # login à mão usam este helper em vez de repetir os três passos com o prazo
  # padrão do Capybara.
  def submit_login_form(admin)
    visit new_admin_session_path
    fill_in "E-mail", with: admin.email_address, wait: SIGN_IN_WAIT
    fill_in "Senha", with: AdminCredentials::VALID_PASSWORD, wait: SIGN_IN_WAIT
    click_button "Entrar", wait: SIGN_IN_WAIT
  end

  # Aplica o tema como o app faz (classe .dark no <html> + localStorage),
  # sem recarregar a página.
  def use_theme(theme)
    page.execute_script(<<~JS, theme)
      localStorage.setItem("theme", arguments[0]);
      document.documentElement.classList.toggle("dark", arguments[0] === "dark");
    JS
  end

  # Clica no botão só depois de ele parar de se mover. A página e os diálogos
  # entram com animação (docs/adr/0059); o Cuprite calcula o ponto do clique
  # antes de clicar, então um clique no meio da animação cai ao lado do botão
  # e o spec reprova só sob carga (CI).
  def click_button_when_stable(locator, within: page, timeout: 5)
    button = within.find_button(locator)
    previous = nil
    deadline = Process.clock_gettime(Process::CLOCK_MONOTONIC) + timeout
    loop do
      rect = button.evaluate_script("(() => { const r = this.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; })()")
      break if rect == previous || Process.clock_gettime(Process::CLOCK_MONOTONIC) > deadline

      previous = rect
      sleep 0.1
    end
    button.click
  end

  def resize_viewport(width, height = DEFAULT_SIZE.last)
    page.current_window.resize_to(width, height)
  end

  # Fotografa a página atual em cada tema e largura pedidos, em página
  # inteira, salvando em `dir/<nome>-<largura>-<tema>.png`. Devolve os
  # caminhos. Volta ao tamanho padrão no fim.
  def capture_screens(name, dir:, themes: THEMES, widths: [ DEFAULT_SIZE.first ], settle: 0.6)
    FileUtils.mkdir_p(dir)
    paths = widths.flat_map do |width|
      resize_viewport(width)
      themes.map do |theme|
        use_theme(theme)
        sleep settle
        File.join(dir, "#{name}-#{width}-#{theme}.png").tap { |path| page.save_screenshot(path, full: true) }
      end
    end
    resize_viewport(*DEFAULT_SIZE)
    paths
  end

  # Simula preferências de mídia do sistema via CDP (ex. reduced_motion:
  # true -> prefers-reduced-motion: reduce; color_scheme: "dark").
  def emulate_media(reduced_motion: nil, color_scheme: nil)
    features = []
    features << { name: "prefers-reduced-motion", value: reduced_motion ? "reduce" : "no-preference" } unless reduced_motion.nil?
    features << { name: "prefers-color-scheme", value: color_scheme } if color_scheme
    page.driver.browser.page.command("Emulation.setEmulatedMedia", features: features)
  end

  def press_key(key)
    page.driver.browser.keyboard.type(key)
  end

  def focused_element_id
    page.evaluate_script("document.activeElement.id")
  end

  # Descrição curta do elemento focado, pra diagnóstico de ordem de Tab:
  # tag, id e nome acessível aproximado.
  def describe_focused_element
    page.evaluate_script(<<~JS)
      (() => {
        const el = document.activeElement;
        if (!el || el === document.body) return "body";
        const name = (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\\s+/g, " ").slice(0, 40);
        return `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""} "${name}"`;
      })()
    JS
  end
end

RSpec.configure do |config|
  config.include BrowserHelpers, type: :system
end
