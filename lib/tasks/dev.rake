# Mesmo motivo de lib/tasks/admin.rake: `desc` é avaliado antes de o app
# inicializar, então a descrição vem direto do arquivo de tradução da CLI.
dev_cli = YAML.load_file(Rails.root.join("config/locales/cli.pt-BR.yml")).dig("pt-BR", "cli", "dev")

namespace :dev do
  # Conta separada da do mantenedor pra verificar o app de dev no navegador
  # (Playwright MCP — docs/adr/0045). Senha nova a cada execução, nunca
  # persistida fora do banco de dev; o 2FA fica ativo, como em qualquer conta
  # (docs/adr/0040), e o código atual é impresso junto.
  desc dev_cli.dig("verification_admin", "description")
  task verification_admin: :environment do
    unless Rails.env.development?
      warn I18n.t("cli.dev.verification_admin.not_development", env: Rails.env)
      exit 1
    end

    owner_role = Role.find_by(name: "owner")
    unless owner_role
      warn I18n.t("cli.admin.create.missing_owner_role")
      exit 1
    end

    password = SecureRandom.base58(24)
    admin = Admin.find_or_initialize_by(email_address: "verificacao@example.com")
    admin.assign_attributes(
      first_name: "Verificação",
      last_name: "no Navegador",
      role: owner_role,
      password: password,
      password_confirmation: password,
      otp_required_for_login: true,
      otp_secret: admin.otp_secret.presence || ROTP::Base32.random,
      failed_login_attempts: 0,
      locked_at: nil,
      change_reason: I18n.t("cli.dev.verification_admin.change_reason")
    )
    admin.save!

    puts I18n.t("cli.dev.verification_admin.ready")
    puts I18n.t("cli.dev.verification_admin.email", email_address: admin.email_address)
    puts I18n.t("cli.dev.verification_admin.password", password: password)
    puts I18n.t("cli.dev.verification_admin.otp", code: ROTP::TOTP.new(admin.otp_secret).now)
  end

  # O código 2FA vale 30s; pegar um novo pela task acima trocaria a senha.
  desc dev_cli.dig("verification_otp", "description")
  task verification_otp: :environment do
    unless Rails.env.development?
      warn I18n.t("cli.dev.verification_admin.not_development", env: Rails.env)
      exit 1
    end

    admin = Admin.find_by(email_address: "verificacao@example.com")
    unless admin&.otp_secret
      warn I18n.t("cli.dev.verification_otp.not_found")
      exit 1
    end

    puts I18n.t("cli.dev.verification_admin.otp", code: ROTP::TOTP.new(admin.otp_secret).now)
  end
end
