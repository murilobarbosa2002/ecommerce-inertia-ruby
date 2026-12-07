# This file is copied to spec/ when you run 'rails generate rspec:install'
require 'spec_helper'
ENV['RAILS_ENV'] ||= 'test'
require_relative '../config/environment'
# Prevent database truncation if the environment is production
abort("The Rails environment is running in production mode!") if Rails.env.production?
# Uncomment the line below in case you have `--require rails_helper` in the `.rspec` file
# that will avoid rails generators crashing because migrations haven't been run yet
# return unless Rails.env.test?
require 'rspec/rails'
# Add additional requires below this line. Rails is not loaded until this point!
require 'capybara/cuprite'
require_relative 'support/rake'
require_relative 'support/admin_credentials'
require_relative 'support/rack_attack'
require_relative 'support/browser_helpers'
require_relative 'support/inertia_helpers'

# Requires supporting ruby files with custom matchers and macros, etc, in
# spec/support/ and its subdirectories. Files matching `spec/**/*_spec.rb` are
# run as spec files by default. This means that files in spec/support that end
# in _spec.rb will both be required and run as specs, causing the specs to be
# run twice. It is recommended that you do not name files matching this glob to
# end with _spec.rb. You can configure this pattern with the --pattern
# option on the command line or in ~/.rspec, .rspec or `.rspec-local`.
#
# The following line is provided for convenience purposes. It has the downside
# of increasing the boot-up time by auto-requiring all files in the support
# directory. Alternatively, in the individual `*_spec.rb` files, manually
# require only the support files necessary.
#
# Rails.root.glob('spec/support/**/*.rb').sort_by(&:to_s).each { |f| require f }

# Ensures that the test database schema matches the current schema file.
# If there are pending migrations it will invoke `db:test:prepare` to
# recreate the test database by loading the schema.
# If you are not using ActiveRecord, you can remove these lines.
begin
  ActiveRecord::Migration.maintain_test_schema!
rescue ActiveRecord::PendingMigrationError => e
  abort e.to_s.strip
end
RSpec.configure do |config|
  # Remove this line if you're not using ActiveRecord or ActiveRecord fixtures
  config.fixture_paths = [
    Rails.root.join('spec/fixtures')
  ]

  # If you're not using ActiveRecord, or you'd prefer not to run each of your
  # examples within a transaction, remove the following line or assign false
  # instead of true.
  config.use_transactional_fixtures = true

  # You can uncomment this line to turn off ActiveRecord support entirely.
  # config.use_active_record = false

  config.include ActiveSupport::Testing::TimeHelpers
  config.include InertiaHelpers, type: :request

  # RSpec Rails uses metadata to mix in different behaviours to your tests,
  # for example enabling you to call `get` and `post` in request specs. e.g.:
  #
  #     RSpec.describe UsersController, type: :request do
  #       # ...
  #     end
  #
  # The different available types are documented in the features, such as in
  # https://rspec.info/features/8-0/rspec-rails
  #
  # You can also infer these behaviours automatically by location, e.g.
  # /spec/models would pull in the same behaviour as `type: :model` but this
  # behaviour is considered legacy and will be removed in a future version.
  #
  # To enable this behaviour uncomment the line below.
  config.infer_spec_type_from_file_location!

  # Filter lines from Rails gems in backtraces.
  config.filter_rails_from_backtrace!
  # arbitrary gems may also be filtered via:
  # config.filter_gems_from_backtrace("gem name")

  config.include FactoryBot::Syntax::Methods

  # As opções do Cuprite vão aqui, não num Capybara.register_driver: o
  # driven_by do Rails registra o driver :cuprite de novo a cada exemplo e
  # descartaria qualquer registro feito antes (docs/bugs/testing-and-tooling.md).
  # process_timeout: o Chromium frio do CI passa dos 10s padrão do Ferrum.
  # timeout: cada comando do navegador espera até 30s (o padrão é 5s): com a CPU
  # do Chromium limitada, ou no CI sem GPU, uma só chamada passa de 5s.
  #
  # `fine_pointer: true` no exemplo faz o Chromium se declarar com mouse
  # (`pointer: fine`, `hover: hover`): o headless se declara sem dispositivo
  # apontador (`pointer: none`), e o que depende de ponteiro fino (o cursor
  # personalizado do painel) não ligaria. As flags do Chromium só valem na hora
  # em que o navegador sobe, e os exemplos reaproveitam o navegador da primeira
  # sessão: por isso esses exemplos usam uma sessão do Capybara própria
  # (`:fine_pointer`, com o seu navegador), e não dependem da ordem em que a
  # suíte roda (docs/bugs/testing-and-tooling.md).
  #
  # `webgl: true` liga a GPU virtual (SwiftShader) do Chromium. Por padrão os
  # exemplos sobem o navegador sem WebGL (`disable-3d-apis`): a cena do painel
  # cai no fundo em CSS (docs/adr/0047) e o login não depende de um shader
  # rodando em software, que no CI sem GPU deixava a página tão lenta que o
  # login estourava o prazo. Só os exemplos que provam a cena pedem `webgl: true`
  # e, pelo mesmo motivo das flags, usam uma sessão própria (`:webgl`).
  config.before(:each, type: :system) do |example|
    browser_options = {}
    browser_options["disable-3d-apis"] = nil unless example.metadata[:webgl]
    if example.metadata[:fine_pointer]
      browser_options["blink-settings"] = "primaryPointerType=4,availablePointerTypes=4,primaryHoverType=2,availableHoverTypes=2"
    end
    flags = %i[fine_pointer webgl].select { |flag| example.metadata[flag] }
    Capybara.session_name = flags.join("_").to_sym unless flags.empty?
    driven_by :cuprite, options: { process_timeout: 30, timeout: 30, browser_options: browser_options }
  end

  config.after(:each, type: :system) do
    Capybara.session_name = :default
  end
end

Shoulda::Matchers.configure do |config|
  config.integrate do |with|
    with.test_framework :rspec
    with.library :rails
  end
end
