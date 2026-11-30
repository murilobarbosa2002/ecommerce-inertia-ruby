require "spec_helper"
require "open3"

# bin/graphify-sync-docs é Python (a ferramenta graphify é Python), mas a
# lógica de juntar fragmentos ao grafo é stdlib pura — os testes dela rodam
# aqui, pela suíte RSpec que o CI já executa, sem precisar do graphify
# instalado.
RSpec.describe "bin/graphify-sync-docs" do
  it "passa nos testes de unidade da lógica de merge" do
    root = File.expand_path("../..", __dir__)
    output, status = Open3.capture2e(
      "python3", "-m", "unittest", "discover", "-s", "spec/scripts", "-p", "*_test.py", chdir: root
    )

    expect(status).to be_success, output
  end
end
