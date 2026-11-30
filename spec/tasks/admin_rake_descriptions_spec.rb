require "spec_helper"
require "open3"
require "yaml"

# A descrição de uma rake task (`desc`) é avaliada quando as tasks são
# carregadas — antes de o app inicializar, ou seja, sem o locale pt-BR e sem
# config/locales/ no I18n. Dentro do RSpec o app já está inicializado, então
# ler a descrição por aqui passaria mesmo com o bug: o teste roda
# `bin/rails` como processo separado, do jeito que o mantenedor vê.
RSpec.describe "Descrições das rake tasks de admin" do
  root = File.expand_path("../..", __dir__)
  descriptions = YAML.load_file(File.join(root, "config/locales/cli.pt-BR.yml")).dig("pt-BR", "cli", "admin")

  def run_rails(root, *args)
    output, status = Open3.capture2e({ "RAILS_ENV" => "test" }, "bin/rails", *args, chdir: root)
    expect(status).to be_success, output
    output
  end

  it "bin/rails -T admin não mostra tradução faltando" do
    expect(run_rails(root, "-T", "admin")).not_to include("Translation missing")
  end

  it "bin/rails -D admin mostra as descrições em português do cli.pt-BR.yml" do
    output = run_rails(root, "-D", "admin")

    expect(output).to include(descriptions.dig("create", "description"))
    expect(output).to include(descriptions.dig("disable_two_factor", "description"))
  end
end
